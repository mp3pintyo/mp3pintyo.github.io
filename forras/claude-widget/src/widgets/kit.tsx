import type { CSSProperties, ReactNode } from 'react';

export type Meret = 's' | 'm' | 'l';
export interface WProps { meret: Meret }

/** Egy widget kerete: 162 pontos kicsi, 342×162-es közepes, 342×370-es nagy, mint a telefonon. */
export function W({ meret, bg, ink, children, style, cls = '' }: { meret: Meret; bg: string; ink: string; children: ReactNode; style?: CSSProperties; cls?: string }) {
  return <div className={`w w-${meret} ${cls}`} style={{ background: bg, color: ink, ...style }}>{children}</div>;
}

const SZEG = ['1110111', '0010010', '1011101', '1011011', '0111010', '1101011', '1101111', '1010010', '1111111', '1111011'];
const VONAL = ['M4 2h16l-3 4H7z', 'M2 4l4 3v12l-3 3-1-1z', 'M22 4l-4 3v12l3 3 1-1z', 'M6 21h12l2 2-2 2H6l-2-2z', 'M2 25l1-1 3 3v12l-4 3z', 'M22 25l-1-1-3 3v12l4 3z', 'M4 44h16l-3-4H7z'];
/** Hétszegmenses kijelző a retró widgetekhez. */
export function Szamjegyek({ n, h, szin, ki }: { n: string; h: number; szin: string; ki: string }) {
  return <svg className="szeg" height={h} viewBox={`0 0 ${n.length * 28 - 4} 46`} aria-label={n} role="img">
    {[...n].map((c, i) => <g key={i} transform={`translate(${i * 28} 0)`}>
      {VONAL.map((d, j) => <path key={j} d={d} fill={SZEG[+c]?.[j] === '1' ? szin : ki} />)}
    </g>)}
  </svg>;
}

const UT: Record<string, string> = {
  plusz: 'M12 5v14M5 12h14', minusz: 'M5 12h14', pipa: 'M5 12.5l4.5 4.5L19 7.5', frissit: 'M19 12a7 7 0 1 1-2-4.9M19 4v4h-4',
  kamera: 'M4 8h3.5L9 6h6l1.5 2H20v11H4zM12 10.2a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4', zaszlo: 'M6 21V4h11l-2.5 4L17 12H6', csepp: 'M12 3.5c3.5 4.2 6 7.3 6 10.5a6 6 0 0 1-12 0c0-3.2 2.5-6.3 6-10.5z',
  nyil: 'M9 5l7 7-7 7', video: 'M4 7h11v10H4zM15 11l5-3v8l-5-3', vissza: 'M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10', kuld: 'M12 19V5M6 11l6-6 6 6', x: 'M6 6l12 12M18 6L6 18',
};
export function Ikon({ n, m = 20, v = 2.2, label }: { n: keyof typeof UT | string; m?: number; v?: number; label?: string }) {
  return <svg width={m} height={m} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={v} strokeLinecap="round" strokeLinejoin="round" aria-hidden={!label} aria-label={label}><path d={UT[n]} /></svg>;
}

export const napokMulva = (ev: number, ho: number, nap: number) => {
  const m = new Date(); const ma = new Date(m.getFullYear(), m.getMonth(), m.getDate());
  return Math.round((new Date(ev, ho - 1, nap).getTime() - ma.getTime()) / 864e5);
};
/** A következő ilyen hónap–nap: így a visszaszámlálók sosem járnak le. */
export const kovetkezo = (ho: number, nap: number) => {
  const ev = new Date().getFullYear(); const d = napokMulva(ev, ho, nap);
  return d >= 0 ? d : napokMulva(ev + 1, ho, nap);
};
