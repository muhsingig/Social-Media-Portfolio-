/** Serves the finished site from /dist with compression, the way a real host does. PORT=4322 node scripts/serve.mjs */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
const root = join(process.cwd(), 'dist'); const cache = new Map();
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
export const serve = (port) => new Promise((ok) => {
  const s = createServer((q, r) => {
    let p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^([.\\/])+/, '');
    let f = join(root, p); let code = 200;
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!f.startsWith(root) || !existsSync(f)) { f = join(root, '404.html'); code = 404; if (!existsSync(f)) { r.writeHead(404); return r.end(); } }
    const type = types[extname(f)] ?? 'application/octet-stream'; const text = /text|javascript|svg|xml/.test(type);
    if (!cache.has(f)) { const b = readFileSync(f); cache.set(f, text ? brotliCompressSync(b, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } }) : b); }
    const body = cache.get(f); const h = { 'content-type': type, 'cache-control': p.includes('_astro') ? 'public, max-age=31536000, immutable' : 'public, max-age=0', 'accept-ranges': 'bytes', ...(text ? { 'content-encoding': 'br' } : {}) };
    const m = !text && /bytes=(\d+)-(\d*)/.exec(q.headers.range ?? '');
    if (m) { const a = +m[1]; const z = m[2] ? +m[2] : body.length - 1; r.writeHead(206, { ...h, 'content-range': `bytes ${a}-${z}/${body.length}`, 'content-length': z - a + 1 }); return r.end(body.subarray(a, z + 1)); }
    r.writeHead(code, { ...h, 'content-length': body.length }); r.end(body);
  }).listen(port, '127.0.0.1', () => ok(s));
});
if (process.argv[1].endsWith('serve.mjs')) { await serve(Number(process.env.PORT ?? 4322)); console.log('http://127.0.0.1:' + (process.env.PORT ?? 4322)); }
