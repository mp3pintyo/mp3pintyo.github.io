import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

export const GY = join(dirname(fileURLToPath(import.meta.url)), '..');
const JSON_UT = join(GY, 'videok.json');
export const olvas = () => JSON.parse(readFileSync(JSON_UT, 'utf8'));
// Az egysoros kis objektumok ({ "id": ... }) egy sorban maradnak, hogy kézzel is jól szerkeszthető legyen.
export const ir = adat => writeFileSync(JSON_UT, JSON.stringify(adat, null, 2).replace(/\{[^{}[\]]*\}/g, m => m.length < 260 && !m.includes('"youtube"') ? m.replace(/\s*\n\s*/g, ' ') : m) + '\n');

export const jpg = (be, nev) => sharp(be).resize(1280, 720, { fit: 'cover', position: 'top' }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(GY, 'kepek', nev));

export function videoId(s) {
  const m = /(?:youtu\.be\/|[?&]v=|\/(?:live|shorts|embed)\/)([\w-]{11})/.exec(s) ?? /^([\w-]{11})$/.exec(s);
  if (!m) throw new Error(`Nem YouTube-cím: ${s}`);
  return m[1];
}

/** A videó bélyegképe (nem kell hozzá bejelentkezés). */
export async function belyegkep(id) {
  for (const f of ['maxresdefault', 'sddefault', 'hqdefault']) {
    const v = await fetch(`https://i.ytimg.com/vi/${id}/${f}.jpg`);
    if (v.ok) { await jpg(Buffer.from(await v.arrayBuffer()), `video-${id}.jpg`); return; }
  }
  throw new Error(`Nincs letölthető bélyegkép: ${id}`);
}

/** Hossz, dátum, láthatóság a yt-dlp-vel. Ha nincs telepítve vagy nem sikerül, null. */
export function videoAdat(id) {
  try {
    const ki = execFileSync('yt-dlp', ['--no-update', '--no-warnings', '--skip-download', '--ignore-no-formats-error', '--print', '%(duration_string)s|%(upload_date)s|%(availability)s|%(title)s', `https://www.youtube.com/watch?v=${id}`], { encoding: 'utf8', timeout: 60000, stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, PYTHONUTF8: '1' } });
    const [hossz, d, lathato, ...cim] = ki.trim().split('|');
    const jo = s => s && s !== 'NA' ? s : undefined;
    return { hossz: jo(hossz), datum: /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}` : undefined, lathato: jo(lathato), cim: jo(cim.join('|')) };
  } catch { return null; }
}

/** Képernyőkép a telepített Chrome-mal. */
export async function fenykep(url, nev, varas = 5000) {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
    const v = await p.goto(url, { waitUntil: 'load', timeout: 60000 });
    if (v && !v.ok()) throw new Error(`${url}: ${v.status()} hibát adott. Adj meg saját képet így: --kep fajl.png`);
    await p.waitForTimeout(varas);
    await jpg(await p.screenshot(), nev);
  } finally { await b.close(); }
}

export const van = existsSync;
