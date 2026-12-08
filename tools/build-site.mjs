#!/usr/bin/env node
/* Builds dist/: what Cloudflare Pages serves.
   The static site is copied as it is. The engine (hosted MCP at /mcp, /api/ask, /api/signal and
   one file per node at /api/v1/nodes/<id>.json) is bundled into dist/_worker.js, Cloudflare
   Pages' "advanced mode", which works with a drag-and-drop upload. Per-node files are served by
   the worker rather than copied, which keeps the upload well under Pages' 1,000-file limit.
   Run `npm run check` first so data/ and api/ are fresh. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const KEEP = ['index.html', 'privacy.html', 'terms.html', 'checked.html', 'favicon.svg', 'robots.txt', 'sitemap.xml', '_headers', 'css', 'js', 'data', 'vendor', 'api'];
fs.rmSync(DIST, {recursive: true, force: true}); fs.mkdirSync(DIST, {recursive: true});
let n = 0;
const SKIP = new Set([path.join(ROOT, 'api/v1/nodes')]);
const walk = (from, to) => { if (SKIP.has(from)) return; const st = fs.statSync(from);
  if (st.isDirectory()){ fs.mkdirSync(to, {recursive: true}); fs.readdirSync(from).forEach(f => walk(path.join(from, f), path.join(to, f))); }
  else if (!/package\.json$/.test(from) && !/js\/figs-ideas[^/]*\.js$/.test(from)){ fs.copyFileSync(from, to); n++; } };   // figure sources are split into data/figs/p<N>.json by tools/check-figs.mjs
KEEP.forEach(f => { if (fs.existsSync(path.join(ROOT, f))) walk(path.join(ROOT, f), path.join(DIST, f)); });
/* Every script and stylesheet the pages load is stamped with a hash of its contents
   (app.js?v=1a2b3c4d). A new deploy changes the address of whatever changed, so a returning
   visitor can never get a fresh page with a stale script, or the other way round. */
const stamp = rel => crypto.createHash('sha256').update(fs.readFileSync(path.join(DIST, rel))).digest('hex').slice(0, 10);
const js = path.join(DIST, 'js/app.js');
fs.writeFileSync(js, fs.readFileSync(js, 'utf8').replace(/import\('\.\/map3d\.js'\)/g, `import('./map3d.js?v=${stamp('js/map3d.js')}')`));
for (const page of ['index.html', 'privacy.html', 'terms.html', 'checked.html']){
  const f = path.join(DIST, page); if (!fs.existsSync(f)) continue;
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/((?:src|href)=")((?:js|data|css)\/[\w.-]+\.(?:js|css))"/g, (m, a, rel) => fs.existsSync(path.join(DIST, rel)) ? `${a}${rel}?v=${stamp(rel)}"` : m));
}
await build({entryPoints: [path.join(ROOT, 'worker/src/index.mjs')], bundle: true, format: 'esm', platform: 'neutral', mainFields: ['module', 'main'],
  minify: true, outfile: path.join(DIST, '_worker.js'), logLevel: 'warning', legalComments: 'none'});
n++;
/* Only the engine's own routes wake the worker. Every page, script, picture and the static graph
   files are served straight from Cloudflare's edge: free, unlimited, and still up even if the
   worker ever hits a limit. */
const ROUTES = {version: 1, include: ['/mcp', '/api/ask', '/api/signal', '/api/v1/nodes/*', '/api/me', '/api/progress', '/auth/*'], exclude: []};
fs.writeFileSync(path.join(DIST, '_routes.json'), JSON.stringify(ROUTES, null, 2) + '\n'); n++;
const kb = Math.round(fs.statSync(path.join(DIST, '_worker.js')).size / 1024);
console.log(`dist/: ${n} files, including _worker.js (${kb} KB: the engine, the graph and the MCP server)`);
/* The site is deployed with wrangler, whose limit is 20,000 files. (Drag-and-drop upload stops at 1,000 and is no longer possible at this size.) */
if (n > 15000) { console.error('Too close to the 20,000-file limit for a wrangler Pages deploy.'); process.exit(1); }
if (n > 1000) console.log('note: over 1,000 files, so this build can only be deployed with wrangler, not by drag and drop.');
