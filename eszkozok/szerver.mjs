// Apró helyi kiszolgáló, csak a saját gépről érhető el. Parancssorból: node eszkozok/szerver.mjs <mappa> [port]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const TIPUS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

export function kiszolgal(mappa, port = 0) {
  const gy = resolve(mappa);
  const sz = createServer((be, ki) => {
    let ut = '/';
    try { ut = decodeURIComponent(new URL(be.url, 'http://x').pathname); } catch { /* hibás cím: főoldal */ }
    let f = resolve(join(gy, ut));
    if (f !== gy && !f.startsWith(gy + sep)) { ki.writeHead(403).end(); return; }
    if (existsSync(f) && statSync(f).isDirectory()) {
      if (!ut.endsWith('/')) { ki.writeHead(301, { location: ut + '/' }).end(); return; }
      f = join(f, 'index.html');
    }
    const van = existsSync(f);
    if (!van) f = join(gy, '404.html');
    if (!existsSync(f)) { ki.writeHead(404).end('Nincs ilyen fájl'); return; }
    ki.writeHead(van ? 200 : 404, { 'content-type': TIPUS[extname(f).toLowerCase()] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(f).pipe(ki);
  });
  return new Promise((jo, rossz) => sz.once('error', rossz).listen(port, '127.0.0.1', () => jo({ port: sz.address().port, leall: () => { sz.closeAllConnections(); sz.close(); } })));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { port } = await kiszolgal(process.argv[2] ?? 'dist', Number(process.argv[3] ?? 8788));
  console.log(`http://127.0.0.1:${port}/`);
}
