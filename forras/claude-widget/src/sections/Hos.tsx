import { memo, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { MEGALLOK, otlet } from '../content';
import { Scene } from '../scene/Scene';
import { eg, holdSzel, horizont, KEZDET, orak, palya, VEG } from '../scene/sky';
import { Buborek } from './Buborek';

const nyugodt = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hol = (t: number) => (t - KEZDET) / (VEG - KEZDET);
const melyik = (t: number) => { let i = 0; MEGALLOK.forEach((m, j) => { if (t >= m.t - .45) i = j; }); return i; };

const APPOK: [string, string, string][] = [
  ['Naptár', '#f4f1ea', 'M5 7h14v12H5zM5 11h14M9 4v4M15 4v4'], ['Levelek', '#1f7fd1', 'M4 7h16v11H4zM4 8l8 6 8-6'],
  ['Térkép', '#2c9c62', 'M12 21c4-5 6-8 6-11a6 6 0 0 0-12 0c0 3 2 6 6 11zM12 8v4'], ['Zene', '#e04468', 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-2.5-2.5M19 16a2.5 2.5 0 1 1-2.5-2.5'],
];

const Telefon = memo(function Telefon({ i, ora }: { i: number; ora: string }) {
  const m = MEGALLOK[i]!, fo = otlet(m.id);
  return <div className="telefon" aria-label={`Telefon ${ora}-kor, rajta: ${fo.nev}`} role="group">
    <div className="kijelzo">
      <div className="allapotsor"><b>{ora}</b><span className="sziget" /><svg width="64" height="14" viewBox="0 0 64 14" fill="currentColor" aria-hidden><path d="M0 9h3v4H0zM5 6h3v7H5zM10 3h3v10h-3zM15 0h3v13h-3z" /><rect x="34" y="1" width="26" height="12" rx="4" opacity=".4" /><rect x="36" y="3" width="18" height="8" rx="2" /></svg></div>
      <div className="kepernyo">
        <div key={fo.id} className="erkezik"><fo.W meret={fo.meret} /></div>
        {m.kicsi.map((k, j) => { const o = otlet(k); return <div key={k + j} className="kicsi"><o.W meret="s" /></div>; })}
        {APPOK.map(([n, sz, d]) => <span key={n} className="app"><i style={{ background: sz, color: sz === '#f4f1ea' ? '#c2331a' : '#fff' }}><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg></i>{n}</span>)}
      </div>
    </div>
  </div>;
});

export function Hos() {
  const [t, setT] = useState(MEGALLOK[0].t as number);
  const cel = useRef(t), most = useRef(t), raf = useRef(0);
  const [megy, setMegy] = useState(false), [all, setAll] = useState(nyugodt), [fogta, setFogta] = useState(false);
  const doboz = useRef<HTMLElement>(null);
  const [arany, setArany] = useState(1.6);

  const menj = (uj: number) => {
    cel.current = Math.min(VEG, Math.max(KEZDET, uj));
    if (nyugodt()) { most.current = cel.current; setT(cel.current); return; }
    if (raf.current) return;
    let elozo = performance.now();
    const lep = (now: number) => {
      const d = cel.current - most.current; const k = 1 - Math.exp(-(now - elozo) / 130); elozo = now;
      most.current = Math.abs(d) < .004 ? cel.current : most.current + d * k;
      setT(most.current);
      raf.current = most.current === cel.current ? 0 : requestAnimationFrame(lep);
    };
    raf.current = requestAnimationFrame(lep);
  };

  useEffect(() => {
    const ro = new ResizeObserver(e => setArany(e[0]!.contentRect.width / e[0]!.contentRect.height)); ro.observe(doboz.current!);
    return () => { ro.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; };
  }, []);

  // A nap lejátszása: megállótól megállóig, mindegyiknél elidőzve.
  useEffect(() => {
    if (!megy) return;
    let i = melyik(cel.current) >= MEGALLOK.length - 1 ? -1 : melyik(cel.current);
    const tovabb = () => { i++; if (i >= MEGALLOK.length) { setMegy(false); return; } menj(MEGALLOK[i]!.t); };
    tovabb(); const id = setInterval(tovabb, 3600);
    return () => clearInterval(id);
  }, [megy]);

  const s = eg(t, palya(arany)), i = melyik(t), o = otlet(MEGALLOK[i]!.id), H = horizont(arany);
  const huz = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget, x0 = e.clientX, t0 = most.current, sz = doboz.current!.clientWidth, orankent = s.nappal ? 15.75 / palya(arany) : 6.4 / holdSzel(palya(arany));
    el.setPointerCapture(e.pointerId); setMegy(false); setFogta(true); e.preventDefault();
    const mozog = (ev: globalThis.PointerEvent) => menj(t0 + (ev.clientX - x0) / sz * orankent);
    const vege = () => { el.removeEventListener('pointermove', mozog); el.removeEventListener('pointerup', vege); el.removeEventListener('pointercancel', vege); };
    el.addEventListener('pointermove', mozog); el.addEventListener('pointerup', vege); el.addEventListener('pointercancel', vege);
  };
  const rgb = (c: readonly number[]) => `rgb(${c.map(v => Math.round(v * 255)).join(' ')})`;

  return <header ref={doboz} className={`hos ${s.sotetTinta ? '' : 'ejjel'}`} style={{ '--top': rgb(s.top), '--hor': rgb(s.hor), '--viz': rgb(s.water) } as CSSProperties}>
    <Scene t={t} all={all} />
    <div className={`fogo ${!fogta && t < 7 ? 'sugo' : ''}`} style={{ left: `${s.fogo.x * 100}%`, bottom: `${(H + s.fogo.y * (1 - H)) * 100}%` }} onPointerDown={huz} aria-hidden><span>Húzd a napot</span></div>
    <div className="hos-szoveg">
      <h1>Egy mondat, és kész a widgeted</h1>
      <p className="bevezeto">A Claude 2026 decembere óta saját widgetet épít a kezdőképernyődre. Húzd végig a napot, és nézd meg, melyik órában mire jó.</p>
    </div>
    <div className="hos-keres"><Buborek key={o.id} szoveg={o.mondat} forras={o.forras} ora={orak(t)} csak={o.csak} /></div>
    <Telefon i={i} ora={orak(t)} />
    <div className="kotel">
      <button className="jatszd" onClick={() => setMegy(v => !v)} aria-label={megy ? 'Megállítom a napot' : 'Lejátszom a napot'}><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>{megy ? <path d="M3 2h4v14H3zM11 2h4v14h-4z" /> : <path d="M4 1.5v15L16.5 9z" />}</svg></button>
      <div className="palya">
        <i className="zsinor" />
        {MEGALLOK.map((m, j) => <span key={m.id} className={`boja ${j === i ? 'itt' : ''}`} style={{ left: `${hol(m.t) * 100}%` }}><i /><b>{orak(m.t)}</b></span>)}
        <i className="csuszka" style={{ left: `${hol(t) * 100}%` }} />
        <input type="range" min={KEZDET} max={VEG} step={.05} value={t} aria-label="Napszak" aria-valuetext={`${orak(t)}, ${o.nev}`} onChange={e => { setMegy(false); menj(+e.target.value); }}
          onKeyDown={e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); setMegy(false); const j = Math.min(MEGALLOK.length - 1, Math.max(0, melyik(cel.current) + d)); menj(MEGALLOK[j]!.t); } }} />
      </div>
      <button className="hullam" onClick={() => setAll(v => !v)} aria-label={all ? 'Induljon a víz' : 'Álljon meg a víz'}><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M1 4q2-3 4 0t4 0 4 0 4 0M1 10q2-3 4 0t4 0 4 0 4 0" />{!all && <path d="M3 13 15 1" />}</svg><span>{all ? 'Induljon a víz' : 'Álljon meg a víz'}</span></button>
    </div>
  </header>;
}
