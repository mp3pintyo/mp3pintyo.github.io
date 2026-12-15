/** Egy nyári nap színei és égitestei. Ugyanebből él az árnyaló és a szöveg színe is. */
export const KEZDET = 5.5;
export const VEG = 23.5;

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;

interface Kulcs { t: number; top: RGB; mid: RGB; hor: RGB; water: RGB; sun: RGB }
const K = (t: number, top: string, mid: string, hor: string, water: string, sun: string): Kulcs =>
  ({ t, top: hex(top), mid: hex(mid), hor: hex(hor), water: hex(water), sun: hex(sun) });

// A Balaton nappali vize tejes zöld, nem kék: ez a "water" oszlop.
const KULCSOK: Kulcs[] = [
  K(5.5, '#86aecb', '#bcccd6', '#ffc9a3', '#7fb3ab', '#ff9d5c'),
  K(7.0, '#7db9d8', '#bfdde3', '#ffe2bd', '#84c4b4', '#ffd08a'),
  K(10, '#5fb1dc', '#a9d8e6', '#e6f4ee', '#7fcbb8', '#fff2cf'),
  K(14, '#4fa8dc', '#9bd2e8', '#e2f3f0', '#74c9b6', '#fffbe9'),
  K(17, '#6fb3d3', '#b9d9da', '#fbe8bd', '#78bfa9', '#ffe7a6'),
  K(19, '#86aecb', '#d5c7b4', '#ffb067', '#6fa592', '#ffb04f'),
  K(20.3, '#7d93bd', '#d59a94', '#ff7a45', '#5d8585', '#ff6a2e'),
  K(21.1, '#22365c', '#5a5670', '#c9684f', '#2c4b5c', '#ff5a2a'),
  K(22, '#0b1a36', '#16304f', '#2c5064', '#123443', '#dfe9f5'),
  K(23.5, '#061126', '#0d2340', '#1b3d52', '#0b2734', '#dfe9f5'),
];

const mix = (a: RGB, b: RGB, u: number): RGB => [0, 1, 2].map(i => a[i]! + (b[i]! - a[i]!) * u) as RGB;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const FEL = 5.0, LE = 20.75; // napkelte és napnyugta a rajzon

/** Az égitestek pályájának szélessége: asztalon a telefon előtt, a tihanyi domb mögött ér véget. */
export const palya = (arany: number) => (arany > 1 ? .5 : .9);

export const holdSzel = (szel: number) => (szel < .6 ? .16 : szel);

export function eg(t: number, szel = .9) {
  let i = KULCSOK.findIndex(k => k.t >= t);
  if (i < 1) i = t >= VEG ? KULCSOK.length - 1 : 1;
  const a = KULCSOK[i - 1]!, b = KULCSOK[i]!;
  const u = clamp((t - a.t) / (b.t - a.t));
  const nap = (t - FEL) / (LE - FEL);
  const hold = clamp((t - 20.6) / 6.4, -.1, 1);
  const nappal = t < 21;
  // x: 0..1 a kép szélességében, y: 0..1 a horizont és a kép teteje között
  const napHely = { x: .05 + nap * szel, y: nap > 0 && nap < 1 ? Math.sin(Math.PI * nap) * .86 : -.25 * Math.min(1, (nap - 1) * 12) };
  const holdHely = { x: (szel < .6 ? .46 : .07) + hold * holdSzel(szel), y: Math.sin(Math.PI * Math.max(hold, 0)) * .98 - (hold <= 0 ? .2 : 0) };
  return {
    top: mix(a.top, b.top, u), mid: mix(a.mid, b.mid, u), hor: mix(a.hor, b.hor, u),
    water: mix(a.water, b.water, u), sun: mix(a.sun, b.sun, u),
    ej: clamp((t - 20.7) / 1.1),
    nap: napHely, hold: holdHely,
    fogo: nappal ? napHely : holdHely, nappal,
    sotetTinta: t < 20.75,
  };
}

/** A horizont magassága alulról, a kép arányától függően. */
export const horizont = (arany: number) => (arany > 1 ? .33 : .3);

export const orak = (t: number) => {
  const perc = Math.round(t * 60 / 5) * 5;
  return `${Math.floor(perc / 60)}:${String(perc % 60).padStart(2, '0')}`;
};
