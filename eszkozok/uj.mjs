// Új oldal felvétele. Példák a README-ben.
import { cpSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { GY, belyegkep, fenykep, ir, jpg, olvas, van, videoAdat, videoId } from './kozos.mjs';
import { kiszolgal } from './szerver.mjs';
import { titkok } from '../src/titkok.mjs';

const o = { type: 'string' };
const { values: a } = parseArgs({ options: { azonosito: o, mappa: o, url: o, video: o, cim: o, leiras: o, fajta: o, nev: o, datum: o, kep: o, varas: o, forras: o, csere: { type: 'boolean' } } });
const baj = s => { console.error(s); process.exit(1); };

if (!a.azonosito || !/^[a-z0-9-]+$/.test(a.azonosito)) baj('Kell: --azonosito (ez lesz a cím vége, kisbetű, szám, kötőjel)');
if (!a.mappa === !a.url) baj('Pontosan az egyik kell: --mappa (idemásolja az oldalt) vagy --url (máshol futó oldalra mutat)');
const adat = olvas(), regi = adat.oldalak.find(x => x.azonosito === a.azonosito);
if (regi && !a.csere) baj(`Már van ilyen: ${a.azonosito}. Ha felül akarod írni, add hozzá: --csere`);
const cim = a.cim ?? regi?.cim, leiras = a.leiras ?? regi?.leiras;
if (!cim || !leiras) baj('Kell: --cim és --leiras');

const video = a.video ? { id: videoId(a.video) } : regi?.video && { ...regi.video };
let info = null;
if (video) {
  await belyegkep(video.id);
  info = videoAdat(video.id);
  if (info?.hossz) video.hossz = info.hossz;
  if (info?.lathato === 'subscriber_only') video.tagoknak = true; else if (info?.lathato === 'public') delete video.tagoknak;
}

if (a.mappa) {
  const be = resolve(a.mappa), cel = join(GY, 'oldalak', a.azonosito), fajl = statSync(be).isFile();
  if (fajl ? !/\.html?$/i.test(extname(be)) : !van(join(be, 'index.html'))) baj(`${be}: egy .html fájl vagy egy index.html-t tartalmazó, kész (megépített) mappa kell`);
  const t = titkok(be);
  if (t.length) baj('Ez nem kerülhet nyilvánosságra, előbb vedd ki:\n- ' + t.map(x => `${basename(x.fajl)}: ${x.mi} (${x.reszlet})`).join('\n- '));
  rmSync(cel, { recursive: true, force: true }); mkdirSync(cel, { recursive: true });
  cpSync(be, fajl ? join(cel, 'index.html') : cel, { recursive: true });
}

const kep = `${a.azonosito}.jpg`;
if (a.kep) await jpg(a.kep, kep);
else {
  const sz = a.mappa && await kiszolgal(join(GY, 'oldalak', a.azonosito));
  try { await fenykep(a.url ?? `http://127.0.0.1:${sz.port}/`, kep, Number(a.varas ?? 5) * 1000); } finally { sz && sz.leall(); }
}

const tetel = {
  azonosito: a.azonosito, cim, leiras,
  datum: a.datum ?? regi?.datum ?? info?.datum ?? new Date().toISOString().slice(0, 10),
  fajta: a.fajta ?? regi?.fajta ?? 'Bemutató',
  ...(video && { video }),
  nezetek: [{ nev: a.nev ?? regi?.nezetek[0].nev ?? 'Oldal', ...(a.url && { url: a.url }), kep, ...(regi?.nezetek[0].fokusz && { fokusz: regi.nezetek[0].fokusz }) }, ...(regi?.nezetek.slice(1) ?? [])],
  ...((a.forras ?? regi?.forras) && { forras: a.forras ?? regi.forras }),
};
if (regi) Object.assign(regi, tetel); else adat.oldalak.push(tetel);
ir(adat);
console.log(`${regi ? 'Frissítve' : 'Felvéve'}: ${cim}. Nézd meg a kepek/${kep} képet, majd: npm run dev`);
