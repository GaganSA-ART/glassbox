#!/usr/bin/env node
/* Builds dist/: what Cloudflare Pages serves.
   The static site is copied as it is. The engine (hosted MCP at /mcp, /api/ask, /api/signal and
   one file per node at /api/v1/nodes/<id>.json) is bundled into dist/_worker.js, Cloudflare
   Pages' "advanced mode", which works with a drag-and-drop upload. Per-node files are served by
   the worker rather than copied, which keeps the upload well under Pages' 1,000-file limit.
   Run `npm run check` first so data/ and api/ are fresh. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const KEEP = ['index.html', 'privacy.html', 'terms.html', 'favicon.svg', 'robots.txt', 'sitemap.xml', '_headers', 'css', 'js', 'data', 'vendor', 'api'];
fs.rmSync(DIST, {recursive: true, force: true}); fs.mkdirSync(DIST, {recursive: true});
let n = 0;
const SKIP = new Set([path.join(ROOT, 'api/v1/nodes')]);
const walk = (from, to) => { if (SKIP.has(from)) return; const st = fs.statSync(from);
  if (st.isDirectory()){ fs.mkdirSync(to, {recursive: true}); fs.readdirSync(from).forEach(f => walk(path.join(from, f), path.join(to, f))); }
  else if (!/package\.json$/.test(from)){ fs.copyFileSync(from, to); n++; } };
KEEP.forEach(f => { if (fs.existsSync(path.join(ROOT, f))) walk(path.join(ROOT, f), path.join(DIST, f)); });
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
if (n > 950) { console.error('Too close to the 1,000-file limit for a Pages drag-and-drop upload.'); process.exit(1); }
