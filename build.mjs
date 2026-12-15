// A videok.json-ból és az oldalak/ mappából elkészíti a dist/ mappát. Csomag nem kell hozzá, csak Node 22+.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beolvas } from './src/adat.mjs';
import { fooldal, megosztas, videosav, videosavStilus } from './src/sablon.mjs';
import { titkok } from './src/titkok.mjs';

const GY = dirname(fileURLToPath(import.meta.url)), D = join(GY, 'dist');
const adat = beolvas(GY);

// Ami a repóba kerül, az nyilvános, ezért kulcs vagy helyi elérési út esetén megállunk.
const talalt = ['oldalak', 'forras', 'videok.json'].flatMap(m => titkok(join(GY, m)));
if (talalt.length) { console.error('Nyilvánosságra nem való részlet:\n- ' + talalt.map(t => `${relative(GY, t.fajl)}: ${t.mi} (${t.reszlet})`).join('\n- ')); process.exit(1); }

rmSync(D, { recursive: true, force: true });
mkdirSync(D);
for (const f of ['stilus.css', 'fo.js', 'ikon.svg']) cpSync(join(GY, 'src', f), join(D, f));
cpSync(join(GY, 'src/betu'), join(D, 'betu'), { recursive: true });
cpSync(join(GY, 'kepek'), join(D, 'kepek'), { recursive: true });
cpSync(join(GY, 'oldalak'), D, { recursive: true });
writeFileSync(join(D, 'index.html'), fooldal(adat));
writeFileSync(join(D, '.nojekyll'), '');

const sajat = adat.oldalak.filter(o => o.nezetek.some(n => !n.url));
for (const o of sajat) {
  const f = join(D, o.azonosito, 'index.html');
  let h = readFileSync(f, 'utf8');
  // Nyilvános videónál annak a bélyegképe a megosztási kép, addig az oldal saját képe.
  const kep = o.video && !o.video.tagoknak ? `video-${o.video.id}.jpg` : o.nezetek.find(n => !n.url).kep;
  const fej = (/property="og:image"/.test(h) ? '' : megosztas({ cim: o.cim, leiras: o.leiras, url: `${adat.cim}/${o.azonosito}/`, kep: `${adat.cim}/kepek/${kep}` })) + videosavStilus;
  // Függvénnyel cserélünk, mert a szövegben lévő $ jelek különben csereparancsnak számítanának.
  if (!/<\/head>/i.test(h) || !/<body[^>]*>/i.test(h)) throw new Error(`${o.azonosito}: az index.html-ben kell <head> és <body>`);
  // A beágyazott programkódban is állhat </head> vagy <body>, ezért az elsőt a fejlécben, illetve a fejléc utánit vesszük.
  const b = h.search(/<body[^>]*>/i), v = h.lastIndexOf('</head>', b);
  const hely = v > 0 ? v : h.search(/<\/head>/i);
  h = h.slice(0, hely) + fej + h.slice(hely).replace(/<body[^>]*>/i, m => m + videosav(o));
  writeFileSync(f, h);
}

const cimek = [adat.cim + '/', ...sajat.map(o => `${adat.cim}/${o.azonosito}/`)];
writeFileSync(join(D, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${cimek.map(c => `<url><loc>${c}</loc></url>`).join('')}</urlset>\n`);
writeFileSync(join(D, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${adat.cim}/sitemap.xml\n`);
writeFileSync(join(D, '404.html'), `<!doctype html><html lang="hu"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nincs ilyen oldal</title><link rel="stylesheet" href="/stilus.css"><main class="cim"><h1>Ez az oldal nincs meg.</h1><p><a class="gomb" href="/">Az összes oldal</a></p></main></html>`);

const meret = d => readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? meret(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
const mb = meret(D) / 1048576;
console.log(`Kész: ${adat.oldalak.length} tétel, ebből ${sajat.length} ebben a repóban, ${mb.toFixed(1)} MB.`);
if (mb > 800) console.warn('Figyelem: a GitHub Pages egy oldalnál legfeljebb 1 GB-ot enged.');
