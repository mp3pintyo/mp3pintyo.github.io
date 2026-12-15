import { useMemo, useState } from 'react';
import { Ikon, kovetkezo, Szamjegyek, W, type WProps } from './kit';

/* Widgetek, amelyek kapcsolat nélkül, a saját tárolt adatukból élnek. */

export function Viz({ meret, sotet, retro, nagyobb, het, kave }: WProps & { sotet?: boolean; retro?: boolean; nagyobb?: boolean; het?: boolean; kave?: boolean }) {
  const CEL = nagyobb ? 10 : 8;
  const [n, setN] = useState(3);
  const tinta = retro ? '#ffb13d' : sotet ? '#d8efff' : '#06324f', bg = retro ? '#1b1206' : sotet ? '#08263b' : '#d9f1ff', viz = retro ? '#3a2609' : sotet ? '#0f5f96' : '#79c6f7';
  const mit = kave ? 'csésze kávé' : 'pohár víz';
  return <W meret={meret} bg={bg} ink={tinta}>
    <div className="viz-szint" style={{ height: `${Math.min(n / CEL, 1) * 100}%`, background: viz }}>
      {n < CEL && <svg viewBox="0 0 120 12" preserveAspectRatio="none"><path d="M0 12V6q15-8 30 0t30 0 30 0 30 0v6z" fill={viz} /></svg>}
    </div>
    <div className="folott">
      {retro ? <Szamjegyek n={String(n)} h={meret === 's' ? 46 : 62} szin="#ffb13d" ki="#ffb13d1c" /> : <div className="t48 f szam">{n}</div>}
      <div className="hf" style={{ marginTop: 6 }}>{n >= CEL ? 'megvan mára' : `${mit} a ${CEL}-ből`.replace('a 8', 'a 8')}</div>
    </div>
    {het && meret !== 's' && <div className="folott" style={{ marginTop: 16 }}>
      <div className="oszlopok" style={{ height: meret === 'l' ? 112 : 40 }}>{[6, 8, 5, 7, 8, 4, n].map((v, i) => <i key={i} style={{ height: `${Math.min(v / CEL, 1) * 100}%`, background: 'currentColor', opacity: i === 6 ? 1 : .45 }} />)}</div>
      <div className="r t13 hf" style={{ gap: 5, marginTop: 5 }}>{['K', 'Sze', 'Cs', 'P', 'Szo', 'V', 'H'].map((d, i) => <span key={i} style={{ flex: 1, textAlign: 'center' }}>{d}</span>)}</div>
    </div>}
    <div className="r also folott">
      <button className="kor" style={{ background: tinta, color: bg }} onClick={() => setN(v => v + 1)} aria-label="Egy pohár hozzáadása"><Ikon n="plusz" /></button>
      <button className="kor" style={{ border: '2px solid currentColor', visibility: n ? 'visible' : 'hidden' }} onClick={() => setN(v => Math.max(0, v - 1))} aria-label="Egy pohár levonása"><Ikon n="minusz" m={16} /></button>
    </div>
  </W>;
}

export function Tabla({ meret }: WProps) {
  const [p, setP] = useState<[number, number]>([7, 5]);
  const ad = (i: 0 | 1) => setP(([a, b]) => (i ? [a, (b + 1) % 100] : [(a + 1) % 100, b]));
  return <W meret={meret} bg="#15110d" ink="#f4e9d4">
    <div className="r" style={{ height: '100%', gap: 10 }}>
      {(['Mi', 'Ők'] as const).map((nev, i) => <button key={nev} className="no" onClick={() => ad(i as 0 | 1)} aria-label={`Pont nekik: ${nev}`} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="t17 f">{nev}</span>
        <Szamjegyek n={String(p[i]).padStart(2, '0')} h={66} szin={i ? '#ffd23e' : '#ff4a2e'} ki={i ? '#ffd23e17' : '#ff4a2e1c'} />
        <span className="t13 hf halk">+1 pont</span>
      </button>)}
      <button className="kor" style={{ border: '2px solid #f4e9d455', alignSelf: 'flex-end' }} onClick={() => setP([0, 0])} aria-label="Új játszma"><Ikon n="frissit" m={18} /></button>
    </div>
  </W>;
}

const N = 8, AKNAK = 9;
const szomszed = (i: number) => { const x = i % N, y = i / N | 0, r: number[] = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < N && y + b >= 0 && y + b < N) r.push((y + b) * N + x + a); return r; };
export function Akna({ meret }: WProps) {
  const [aknak, setAknak] = useState<Set<number> | null>(null), [nyitott, setNyitott] = useState<Set<number>>(new Set()), [zaszlok, setZaszlok] = useState<Set<number>>(new Set()), [jelol, setJelol] = useState(false);
  const bumm = aknak !== null && [...nyitott].some(i => aknak.has(i)), nyert = nyitott.size === N * N - AKNAK && !bumm, vege = bumm || nyert;
  const uj = () => { setAknak(null); setNyitott(new Set()); setZaszlok(new Set()); setJelol(false); };
  const lep = (i: number) => {
    if (vege || nyitott.has(i)) return;
    if (jelol) { const z = new Set(zaszlok); z.has(i) ? z.delete(i) : z.add(i); setZaszlok(z); return; }
    if (zaszlok.has(i)) return;
    let a = aknak;
    if (!a) { a = new Set(); const tilos = new Set([i, ...szomszed(i)]); while (a.size < AKNAK) { const k = Math.random() * N * N | 0; if (!tilos.has(k)) a.add(k); } setAknak(a); }
    const ny = new Set(nyitott), sor = [i];
    while (sor.length) { const k = sor.pop()!; if (ny.has(k)) continue; ny.add(k); if (!a.has(k) && !szomszed(k).some(s => a.has(s))) sor.push(...szomszed(k).filter(s => !ny.has(s))); }
    setNyitott(ny);
  };
  const SZ = ['', '#8fd0ff', '#9be58a', '#ffa08c', '#d9b8ff', '#ffd26b', '#7ee6dd', '#fff', '#fff'];
  return <W meret={meret} bg="#23303d" ink="#f1f6fa" style={{ padding: 12 }}>
    <div className="r kozt" style={{ height: 30, marginBottom: 8 }}>
      <span className="t17 f szam">{bumm ? 'Bumm!' : nyert ? 'Megvan mind' : `${AKNAK - zaszlok.size} akna`}</span>
      <span className="r">{vege ? <button className="gomb" style={{ background: '#f1f6fa', color: '#23303d', height: 30 }} onClick={uj}>Új játék</button>
        : <button className="gomb" aria-pressed={jelol} style={{ height: 30, background: jelol ? '#ff6a4d' : '#3b4c5d', color: jelol ? '#2a0a02' : '#fff' }} onClick={() => setJelol(v => !v)}><Ikon n="zaszlo" m={16} />Zászló</button>}</span>
    </div>
    <div className="akna">{Array.from({ length: N * N }, (_, i) => {
      const ny = nyitott.has(i), ak = aknak?.has(i), db = ny && aknak && !ak ? szomszed(i).filter(s => aknak.has(s)).length : 0, mut = ny || (vege && ak);
      return <button key={i} onClick={() => lep(i)} aria-label={`${(i / N | 0) + 1}. sor ${i % N + 1}. mező${ny ? `, ${db} akna mellette` : zaszlok.has(i) ? ', zászló' : ''}`} style={{ background: mut ? (ak ? '#ff6a4d' : '#2d3c4b') : '#5b7288', color: SZ[db] }}>
        {mut && ak ? <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#2a0a02' }} /> : ny ? db || '' : zaszlok.has(i) ? <span style={{ color: '#ffb7a6' }}><Ikon n="zaszlo" m={17} /></span> : ''}
      </button>;
    })}</div>
  </W>;
}

export function Nyaralas({ meret }: WProps) {
  const nap = kovetkezo(7, 4);
  const [kesz, setKesz] = useState([true, false, false]);
  const lista = ['Szállás', 'Vonatjegy', 'Sátorcövek'];
  return <W meret={meret} bg="#ff6038" ink="#2c0a00">
    <div className="r" style={{ height: '100%', gap: 18, alignItems: 'stretch' }}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: meret === 's' ? 1 : '0 0 122px' }}>
        <div className="t48 f szam">{nap}</div><div className="t17 hf" style={{ marginTop: 4 }}>nap a Balatonig</div>
        <div className="also t13 hf">július 4-én indulunk</div>
      </div>
      {meret !== 's' && <div className="no" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {lista.map((s, i) => <button key={s} className="sor hf" aria-pressed={kesz[i]} onClick={() => setKesz(k => k.map((v, j) => (j === i ? !v : v)))}><span className="negyzet" style={kesz[i] ? { background: '#2c0a00', color: '#ff6038', borderColor: '#2c0a00' } : undefined}>{kesz[i] && <Ikon n="pipa" m={15} v={3.2} />}</span><span style={{ textDecoration: kesz[i] ? 'line-through' : 'none' }}>{s}</span></button>)}
      </div>}
    </div>
  </W>;
}

export function Advent({ meret }: WProps) {
  const nap = kovetkezo(12, 24), ma = 24 - nap;
  const [meg, setMeg] = useState(['Anyának sál', 'Marcinak társas', 'Papának kávé']);
  return <W meret={meret} bg="#0f4a30" ink="#f6f1e4">
    <div className="r kozt" style={{ alignItems: 'flex-end' }}><span className="t48 f szam">{nap}</span><span className="t17 hf" style={{ paddingBottom: 4 }}>{nap ? 'nap karácsonyig' : 'ma van karácsony'}</span></div>
    <div className="advent" style={{ marginTop: 14 }}>{Array.from({ length: 24 }, (_, i) => <i key={i} style={i + 1 < ma ? { background: '#f6f1e4', color: '#0f4a30' } : i + 1 === ma ? { background: '#e5352b', color: '#fff' } : { background: '#f6f1e426' }}>{i + 1}</i>)}</div>
    <div className="also">{meg.length ? <><div className="t13 hf halk" style={{ marginBottom: 2 }}>Még megveszem</div>{meg.map(m => <button key={m} className="sor hf" style={{ minHeight: 34 }} onClick={() => setMeg(l => l.filter(x => x !== m))} aria-label={`Megvettem: ${m}`}><span className="negyzet" />{m}</button>)}</>
      : <button className="r t17 hf" style={{ minHeight: 40 }} onClick={() => setMeg(['Anyának sál', 'Marcinak társas', 'Papának kávé'])}><Ikon n="pipa" v={3} /> Minden ajándék megvan</button>}</div>
  </W>;
}

export function Noveny({ meret }: WProps) {
  const [v, setV] = useState(1);
  const lev = v > 2 ? 0 : v > 1 ? 10 : 34;
  return <W meret={meret} bg="#f4c9d8" ink="#3a0f25">
    <div className="t17 f">Béla, a fikusz</div><div className="t13 hf">{v > 2 ? 'Köszöni, jól van' : v > 1 ? 'Alakul, kér még' : 'Szomjas 4 napja'}</div>
    <svg viewBox="0 0 130 76" style={{ position: 'absolute', left: 14, bottom: 10, width: 92, height: 92, overflow: 'visible' }} aria-hidden>
      <g stroke="#1f6b41" strokeWidth="5" strokeLinecap="round" fill="none"><path d="M50 52V10" /></g>
      {[[-1, 34, 0], [1, 24, 0], [-1, 14, 1], [1, 6, 1]].map(([s, y, k], i) => <g key={i} transform={`translate(50 ${y}) rotate(${s! * (28 + lev - k! * 14)}) scale(${s} 1)`} style={{ transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }}><path d="M0 0Q20-18 42-4 22 14 0 0z" fill={v > 1 ? '#2f9a5c' : '#8aa04a'} style={{ transition: 'fill .6s' }} /></g>)}
      <path d="M28 50h44l-6 34H34z" fill="#c2452d" /><path d="M24 46h52v9H24z" fill="#a43722" />
    </svg>
    <button className="kor" style={{ position: 'absolute', right: 14, bottom: 14, background: '#3a0f25', color: '#f4c9d8' }} onClick={() => setV(x => (x > 2 ? 1 : x + 1))} aria-label="Megöntözöm"><Ikon n="csepp" /></button>
  </W>;
}

const KOMPOK = [380, 440, 480, 515, 560, 600, 640, 680, 720, 760, 800, 840, 880, 920, 960, 1000, 1040, 1080, 1120, 1170, 1230, 1290];
const ora = (p: number) => `${p / 60 | 0}:${String(p % 60).padStart(2, '0')}`;
export function Komp({ meret, most = 485 }: WProps & { most?: number }) {
  const [ir, setIr] = useState(0);
  const jon = useMemo(() => { const l = KOMPOK.map(k => k + ir * 20).filter(k => k >= most); return (l.length >= 3 ? l : [...l, ...KOMPOK.map(k => k + 1440)]).slice(0, 3); }, [most, ir]);
  const perc = jon[0]! - most;
  return <W meret={meret} bg="#0a527f" ink="#ffffff">
    <div className="r kozt"><span className="t17 f">{ir ? 'Szántódrév – Tihany' : 'Tihany – Szántódrév'}</span><button className="gomb t13" style={{ background: '#ffffff26', height: 32, padding: '0 12px' }} onClick={() => setIr(v => 1 - v)}>Visszaút</button></div>
    <div className="r also" style={{ alignItems: 'flex-end', gap: 22 }}>
      <div className="no"><div className="r" style={{ alignItems: 'baseline', gap: 6 }}><span className="t48 f szam">{perc > 180 ? ora(jon[0]! % 1440) : perc}</span><span className="t17 hf">{perc > 180 ? 'az első' : 'perc'}</span></div><div className="hf halk" style={{ marginTop: 4 }}>a következő kompig</div></div>
      <div className="t20 hf szam" style={{ textAlign: 'right', lineHeight: 1.35 }}>{jon.map((j, i) => <div key={i} style={{ opacity: i ? .78 : 1 }}>{ora(j % 1440)}</div>)}</div>
    </div>
  </W>;
}

const fazis = () => ((Date.now() / 864e5 + 2440587.5 - 2451550.1) / 29.530588853) % 1;
export function Hold({ meret }: WProps) {
  const f = fazis(), feny = Math.round((1 - Math.cos(2 * Math.PI * f)) * 50), R = 34, k = Math.cos(2 * Math.PI * f) * R;
  const nev = f < .03 || f > .97 ? 'Újhold' : f < .22 ? 'Növő sarló' : f < .28 ? 'Első negyed' : f < .47 ? 'Növő hold' : f < .53 ? 'Telihold' : f < .72 ? 'Fogyó hold' : f < .78 ? 'Utolsó negyed' : 'Fogyó sarló';
  const jobb = f < .5, d = `M0 ${-R}A${R} ${R} 0 0 ${jobb ? 1 : 0} 0 ${R}A${Math.abs(k)} ${R} 0 0 ${(k > 0) === jobb ? 0 : 1} 0 ${-R}z`;
  return <W meret={meret} bg="#131f3d" ink="#f3f0e2">
    <svg viewBox="-36 -36 72 72" width="76" height="76" role="img" aria-label={nev}><circle r={R} fill="#2b3a61" /><path d={d} fill="#f3e9c4" /></svg>
    <div className="also"><div className="t17 f">{nev}</div><div className="t13 hf halk" style={{ marginTop: 3 }}>{feny}% látszik ma este</div></div>
  </W>;
}

export function Edzes({ meret }: WProps) {
  const adat: [string, number, number][] = [['Hát', 12, 14], ['Mell', 9, 12], ['Láb', 4, 12], ['Váll', 7, 8]];
  return <W meret={meret} bg="#e3f54a" ink="#1c2100">
    <div className="r kozt"><span className="t17 f">Láb van soron</span><span className="t13 hf">heti sorozat</span></div>
    <div className="also" style={{ display: 'grid', gap: 7 }}>{adat.map(([n, a, c]) => <div key={n} className="r"><span className="hf" style={{ width: 42 }}>{n}</span><span className="sav no" style={{ background: '#1c210026' }}><i style={{ width: `${a / c * 100}%`, background: n === 'Láb' ? '#e2261c' : '#1c2100' }} /></span><span className="t13 hf szam" style={{ width: 38, textAlign: 'right' }}>{a}/{c}</span></div>)}</div>
  </W>;
}

export function KiFoz({ meret }: WProps) {
  const nevek = ['Anna', 'Marci', 'Zsófi', 'Papa'];
  const [i, setI] = useState(2);
  return <W meret={meret} bg="#f2efe6" ink="#20160d">
    <div className="hf">Ma ő főz</div><div className="t34 f" style={{ marginTop: 6, color: '#c3260d' }}>{nevek[i]}</div>
    <button className="gomb also" style={{ background: '#20160d', color: '#f2efe6', width: '100%', height: 40 }} onClick={() => setI(v => (v + 1 + (Math.random() * 3 | 0)) % 4)}>Sorsolj újra</button>
  </W>;
}
