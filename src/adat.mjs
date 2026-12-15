// Beolvassa és ellenőrzi a videok.json-t. Hibánál érthető üzenettel áll meg, mert kézzel is szerkeszthető.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function beolvas(gyoker) {
  const adat = JSON.parse(readFileSync(join(gyoker, 'videok.json'), 'utf8'));
  const hibak = [], latott = new Set();
  const kepKell = (nev, hol) => { if (!nev || !existsSync(join(gyoker, 'kepek', nev))) hibak.push(`${hol}: hiányzik a kép: kepek/${nev}`); };

  for (const o of adat.oldalak) {
    const hol = o.azonosito ?? o.cim ?? '(névtelen tétel)';
    if (!/^[a-z0-9-]+$/.test(o.azonosito ?? '')) hibak.push(`${hol}: az azonosito csak kisbetű, szám és kötőjel lehet`);
    if (latott.has(o.azonosito)) hibak.push(`${hol}: kétszer szerepel`);
    latott.add(o.azonosito);
    for (const mezo of ['cim', 'leiras', 'fajta']) if (!o[mezo]) hibak.push(`${hol}: hiányzik a(z) ${mezo}`);
    if (!/^\d{4}-\d\d-\d\d$/.test(o.datum ?? '')) hibak.push(`${hol}: a datum ilyen legyen: 2026-12-15`);
    if (o.video) {
      if (!/^[\w-]{11}$/.test(o.video.id ?? '')) hibak.push(`${hol}: a video.id 11 karakteres YouTube-azonosító`);
      kepKell(`video-${o.video.id}.jpg`, hol);
    }
    if (!o.nezetek?.length) hibak.push(`${hol}: legalább egy nézet kell`);
    for (const n of o.nezetek ?? []) {
      kepKell(n.kep, hol);
      // Ha nincs url, akkor az oldal ebben a repóban van, az oldalak/<azonosito>/ mappában.
      if (!n.url && !existsSync(join(gyoker, 'oldalak', o.azonosito, 'index.html'))) hibak.push(`${hol}: nincs url, és az oldalak/${o.azonosito}/index.html sem létezik`);
      if (n.url && !n.url.startsWith('https://')) hibak.push(`${hol}: az url https:// kezdetű legyen`);
    }
  }
  if (hibak.length) throw new Error('Hiba a videok.json-ban:\n- ' + hibak.join('\n- '));
  adat.oldalak.sort((a, b) => b.datum.localeCompare(a.datum));
  return adat;
}

export const videoCim = v => `https://www.youtube.com/watch?v=${v.id}`;
export const oldalCim = (o, n) => n.url ?? `${o.azonosito}/`;
