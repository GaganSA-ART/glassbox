// usage: node tools/audit/serve-gzip.mjs <dir> [port]. Static server with gzip, to approximate what Cloudflare sends (it uses brotli, which is smaller still).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const root = path.resolve(process.argv[2] || '.'), port = +(process.argv[3] || 8767);
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png'};
const cache = new Map();
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); return res.end('nf'); }
  const ext = path.extname(f), type = types[ext] || 'application/octet-stream';
  const buf = fs.readFileSync(f);
  const gz = /gzip/.test(req.headers['accept-encoding'] || '') && /text|json|svg|javascript/.test(type);
  const headers = {'Content-Type': type, 'Cache-Control': 'no-store'};
  if (gz){
    const key = f + ':' + fs.statSync(f).mtimeMs;
    let z = cache.get(key); if (!z){ z = zlib.gzipSync(buf, {level: 6}); cache.set(key, z); }
    headers['Content-Encoding'] = 'gzip'; headers['Content-Length'] = z.length; res.writeHead(200, headers); return res.end(z);
  }
  headers['Content-Length'] = buf.length; res.writeHead(200, headers); res.end(buf);
}).listen(port, () => console.log('serving', root, 'on', port));
