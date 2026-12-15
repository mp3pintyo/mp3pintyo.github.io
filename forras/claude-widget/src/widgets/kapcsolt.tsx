import { useState } from 'react';
import { Ikon, W, type WProps } from './kit';

/* Widgetek, amelyek a weben, egy csatolt appból, Claude-tól vagy ütemezett feladatból élnének. Itt mintaadattal. */

export function Reggel({ meret }: WProps) {
  const sor = (a: string, b: string, c: string) => <div style={{ borderTop: '1.5px solid #3a270033', padding: '10px 0' }}><div className="r kozt"><span className="hf">{a}</span><span className="t13 hf szam">{b}</span></div><div className="t13" style={{ marginTop: 3, lineHeight: 1.35 }}>{c}</div></div>;
  return <W meret={meret} bg="#ffc83d" ink="#332200">
    <div className="t28 f">Délelőtt sűrű,<br />délután szabad</div>
    <div className="hf" style={{ margin: '10px 0 14px' }}>28 °C, délután feltámad a szél</div>
    {sor('Költségterv átnézése', '10:00', 'Judit a tavalyi számokat kéri, a 3. lapon vannak.')}
    {sor('2 levél vár válaszra', 'ma', 'A nyomda a borító színét kérdezi, Péter a csütörtököt.')}
    {sor('Pingpong a kertben', '19:30', 'Áron hozza az ütőket, ti vagytok a címvédők.')}
    <div className="also t13 hf">Készült 6:00-kor, 3 appból</div>
  </W>;
}

export function Megbeszeles({ meret }: WProps) {
  const [be, setBe] = useState(false);
  return <W meret={meret} bg="#0d4a44" ink="#eafff6">
    <div className="r" style={{ height: '100%', gap: 16, alignItems: 'stretch' }}>
      <div style={{ flex: '0 0 138px', display: 'flex', flexDirection: 'column' }}><div className="t13 hf" style={{ color: '#8ff0cd' }}>12 perc múlva</div><div className="t20 f" style={{ marginTop: 5 }}>Költségterv átnézése</div>
        <button className="gomb also" style={{ background: '#8ff0cd', color: '#06302b', height: 40 }} onClick={() => setBe(v => !v)}><Ikon n={be ? 'pipa' : 'video'} m={18} />{be ? 'Megnyílna' : 'Belépek'}</button></div>
      <ul className="no" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 14, lineHeight: 1.28 }}><li>Vidd a tavalyi számokat, a 3. lap.</li><li>Döntés kell a nyomdáról.</li><li>Judit 10:40-kor elmegy.</li></ul>
    </div>
  </W>;
}

export function Strand({ meret }: WProps) {
  const [este, setEste] = useState(false);
  return <W meret={meret} bg={este ? '#0c6f6c' : '#ffdf8a'} ink={este ? '#f0fffb' : '#2e2200'}>
    <div className="r kozt"><span className="t17 f">SUP, Füred</span><span className="r t13 hf">{este ? 'nincs jelzés' : <><i className="vihar" /> elsőfokú jelzés</>}</span></div>
    <div className="t34 f" style={{ marginTop: 14 }}>{este ? 'Mehetsz' : 'Most ne menj'}</div>
    <div className="r also kozt"><span className="hf">{este ? 'Szél 9 km/h, víz 24 °C' : 'Szél 42 km/h, estére eláll'}</span><button className="gomb t13" style={{ height: 34, background: este ? '#f0fffb' : '#2e2200', color: este ? '#0c4f4c' : '#ffdf8a' }} onClick={() => setEste(v => !v)}>{este ? 'Most' : '19 óra'}</button></div>
  </W>;
}

const POLC: Record<string, RegExp> = {
  Zöldség: /paradicsom|paprika|hagyma|krumpli|alma|banán|saláta|uborka|dinnye|barack|répa/i,
  Pékáru: /kenyér|kifli|zsemle|pogácsa|kalács/i,
  Hűtő: /tej|vaj|joghurt|sajt|túró|tojás|kolbász|sonka|hal/i,
};
const polca = (s: string) => Object.keys(POLC).find(k => POLC[k]!.test(s)) ?? 'Többi';
export function Bevasarlas({ meret }: WProps) {
  const [lista, setLista] = useState(['Paradicsom', 'Görögdinnye', 'Kenyér', 'Túró', 'Tejföl']);
  const [kesz, setKesz] = useState<string[]>(['Kenyér']);
  const [uj, setUj] = useState('');
  const csop = ['Zöldség', 'Pékáru', 'Hűtő', 'Többi'].map(p => [p, lista.filter(v => polca(v) === p)] as const).filter(([, l]) => l.length);
  const felvesz = () => { const s = uj.trim(); if (s) { const n = s[0]!.toUpperCase() + s.slice(1); if (!lista.includes(n)) setLista(l => [...l, n]); } setUj(''); };
  return <W meret={meret} bg="#dcedc4" ink="#18280c">
    <div className="t20 f">{lista.length - kesz.length ? `${lista.length - kesz.length} van hátra` : 'Minden a kosárban'}</div>
    <div className="no gorgo" tabIndex={0} role="group" aria-label="Görgethető lista">
      {csop.map(([p, l]) => <div key={p}>
        <div className="t13 hf" style={{ marginTop: 9, color: '#37611a' }}>{p}</div>
        {l.map(v => { const k = kesz.includes(v); return <button key={v} className="sor hf" style={{ minHeight: 36 }} aria-pressed={k} onClick={() => setKesz(a => (k ? a.filter(y => y !== v) : [...a, v]))}>
          <span className="negyzet" style={k ? { background: '#37611a', borderColor: '#37611a', color: '#fff' } : undefined}>{k && <Ikon n="pipa" m={15} v={3.2} />}</span>
          <span style={{ textDecoration: k ? 'line-through' : undefined }}>{v}</span>
        </button>; })}
      </div>)}
    </div>
    <form className="r mezo" style={{ height: 46, background: '#ffffffb0', borderRadius: 23, padding: '0 5px 0 16px', flex: 'none' }} onSubmit={e => { e.preventDefault(); felvesz(); }}>
      <input value={uj} maxLength={40} onChange={e => setUj(e.target.value)} placeholder="Írd be: sajt, alma, só" aria-label="Új tétel a listára" />
      <button className="kor" style={{ background: '#37611a', color: '#fff', borderRadius: '50%' }} aria-label="Hozzáadom"><Ikon n="plusz" /></button>
    </form>
  </W>;
}

export function Foto({ meret }: WProps) {
  const nap: [string, number, boolean][] = [['K', 30, false], ['Sze', 78, true], ['Cs', 55, false], ['P', 90, true], ['Szo', 22, false], ['V', 64, true]];
  return <W meret={meret} bg="#1d1b1a" ink="#f5eee6">
    <span className="t17 f">Péntek a legjobb fény</span>
    <div className="also" style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 8, alignItems: 'end' }}>{nap.map(([n, v, jo]) => <div key={n} style={{ textAlign: 'center' }}>
      <div style={{ height: 22, display: 'grid', placeItems: 'center', color: '#ffb454' }}>{jo && <Ikon n="kamera" m={17} />}</div>
      <div style={{ height: v * .5, background: jo ? '#ffb454' : '#f5eee633', borderRadius: 6 }} /><div className="t13 hf" style={{ marginTop: 5 }}>{n}</div></div>)}</div>
  </W>;
}

export function Arfolyam({ meret }: WProps) {
  return <W meret={meret} bg="#ffffff" ink="#101413">
    <div className="t13 hf halk">1 euró</div><div className="t34 f szam" style={{ marginTop: 4 }}>381,4</div><div className="t13 hf" style={{ marginTop: 5, color: '#b3261e' }}>+1,2 Ft tegnap óta</div>
    <svg viewBox="0 0 130 44" width="130" height="44" className="also" aria-hidden><path d="M2 34L16 30 32 36 48 26 64 28 80 18 96 22 112 10 125 7" fill="none" stroke="#101413" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><circle cx="125" cy="7" r="4.5" fill="#b3261e" /></svg>
  </W>;
}

export function Allapot({ meret }: WProps) {
  const [baj, setBaj] = useState(false);
  return <W meret={meret} bg={baj ? '#ffb000' : '#12734a'} ink={baj ? '#2b1c00' : '#effff6'}>
    <div className="r kozt"><span className="hf">API</span><button className="kor" style={{ width: 32, height: 32, margin: '-5px -5px 0 0' }} onClick={() => setBaj(v => !v)} aria-label="Frissítés"><Ikon n="frissit" m={18} /></button></div>
    <div className="t20 f also">{baj ? 'Lassú válaszok' : 'Minden rendszer működik'}</div><div className="t13 hf" style={{ marginTop: 6 }}>{baj ? '14 perce tart' : '42 napja hibátlan'}</div>
  </W>;
}

export function Hirek({ meret }: WProps) {
  const h = [['Új komp áll forgalomba a Balatonon', 'Közlekedés'], ['Megemelik a tó nyári vízszintjét', 'Környezet'], ['Éjszakai úszás: idén is nyit a móló', 'Program'], ['Három falu közös piacot nyitott', 'Gazdaság']];
  return <W meret={meret} bg="#f3f5f6" ink="#14181b">
    <div className="t20 f" style={{ lineHeight: 1.2 }}>Ma minden a vízről szól: új komp, magasabb vízállás, éjszakai úszás.</div>
    <div className="t13 hf" style={{ color: '#b3261e', margin: '7px 0 9px' }}>Claude összefoglalója 12 cikkből</div>
    {h.map(([c, r]) => <div key={c} style={{ borderTop: '1.5px solid #14181b22', paddingTop: 8, flex: 1 }}><div className="hf egy">{c}</div><div className="t13 halk" style={{ marginTop: 3 }}>{r}</div></div>)}
  </W>;
}

export function Levelek({ meret }: WProps) {
  const ossz = [['Nyomda', 'Melyik piros legyen?'], ['Péter', 'Csütörtök vagy péntek?'], ['Iskola', 'Kérjük az aláírt lapot']] as const;
  const [p, setP] = useState<string[]>([]);
  return <W meret={meret} bg="#ffd0ba" ink="#3b1204">
    <div className="t17 f">{p.length === 3 ? 'Mindre van piszkozat' : `${3 - p.length} levél vár válaszra`}</div>
    <div className="also">{ossz.map(([ki, mi]) => { const k = p.includes(ki); return <div key={ki} className="r" style={{ height: 36 }}>
      <div className="no egy"><b>{ki}</b> {mi}</div>
      <button className="t13 gomb" style={{ height: 30, padding: '0 11px', background: k ? 'transparent' : '#3b1204', color: k ? '#3b1204' : '#ffd0ba' }} onClick={() => setP(v => (k ? v : [...v, ki]))} aria-label={`Piszkozat: ${ki}`}>{k ? 'Kész' : 'Piszkozat'}</button></div>; })}</div>
  </W>;
}

const VALASZ: Record<string, string> = {
  'Mi fogyott a legjobban?': 'Az etióp: 14 csomag a héten, kétszer annyi, mint a brazil.',
  'Ki vár a legrégebben?': 'Kovács Nóra, 3 napja. A csomagja ma feladható.',
};
export function Rendelesek({ meret }: WProps) {
  const [k, setK] = useState<string | null>(null);
  const r = [['Kovács Nóra', 'Etióp 250 g, 2 db', '3 napja'], ['Bistro Móló', 'Brazil 1 kg', 'tegnap'], ['Szabó Áron', 'Válogatás', 'ma'], ['Tóth Emma', 'Etióp 500 g', 'ma'], ['Kikötő Kávézó', 'Espresso 3 kg', 'ma'], ['Varga Lili', 'Koffeinmentes', 'ma']];
  return <W meret={meret} bg="#3d2013" ink="#ffead8">
    <div className="r kozt"><span className="t20 f">6 új rendelés</span><span className="hf szam" style={{ color: '#ffb570' }}>84 200 Ft</span></div>
    <div className="gorgo" style={{ flex: "none", height: 200, margin: "10px -8px auto 0" }} tabIndex={0} role="group" aria-label="Görgethető rendelések">
      {k ? <div style={{ padding: '10px 0' }}><div className="hf" style={{ color: '#ffb570' }}>{k}</div><p className="t20 hf" style={{ lineHeight: 1.3, margin: '8px 0 14px' }}>{VALASZ[k]}</p><button className="gomb" style={{ background: '#ffead822' }} onClick={() => setK(null)}>Vissza a listához</button></div>
        : r.map(([n, m, i]) => <div key={n} className="r" style={{ height: 50, scrollSnapAlign: 'start', borderTop: '1.5px solid #ffead81f' }}><div className="no"><div className="hf egy">{n}</div><div className="t13 halk egy" style={{ marginTop: 2 }}>{m}</div></div><span className="t13 hf">{i}</span></div>)}
    </div>
    <div style={{ display: 'grid', gap: 6 }}>{Object.keys(VALASZ).map(q => <button key={q} className="gomb" style={{ background: k === q ? '#ffb570' : '#ffead8', color: '#3d2013', justifyContent: 'space-between', width: '100%', height: 38 }} onClick={() => setK(q)}>{q}<Ikon n="kuld" m={17} /></button>)}</div>
  </W>;
}

export function Teendok({ meret }: WProps) {
  const t = [['Számla a könyvelőnek', 'lejárt', '#ff8a73'], ['Videó vágása', 'ma', '#ffd35c'], ['Gumicsere időpont', 'péntek', '#8fd3ff']] as const;
  const [k, setK] = useState<string[]>([]);
  return <W meret={meret} bg="#2a2730" ink="#f6f3fa">
    <span className="t17 f">{k.length === 3 ? 'Mára kész vagy' : `${3 - k.length} teendő`}</span>
    <div className="also">{t.map(([n, i, sz]) => { const van = k.includes(n); return <button key={n} className="sor" style={{ minHeight: 36 }} aria-pressed={van} onClick={() => setK(v => (van ? v.filter(y => y !== n) : [...v, n]))}>
      <span className="negyzet" style={{ borderColor: sz, color: '#2a2730', background: van ? sz : 'none', borderRadius: 11 }}>{van && <Ikon n="pipa" m={15} v={3.2} />}</span>
      <span className="no hf egy" style={{ opacity: van ? .65 : 1 }}>{n}</span><span className="t13 hf" style={{ color: sz }}>{van ? 'kész' : i}</span></button>; })}</div>
  </W>;
}

export function Szerver({ meret }: WProps) {
  const [v, setV] = useState([38, 61, 84]);
  const n = ['Processzor', 'Memória', 'Videókártya'];
  return <W meret={meret} bg="#08251a" ink="#c9ffe0">
    <div className="r kozt"><span className="t17 f">Otthoni gép</span><button className="kor" style={{ width: 32, height: 32, margin: '-6px -6px -6px 0' }} aria-label="Frissítés" onClick={() => setV(v.map(() => 12 + Math.random() * 84 | 0))}><Ikon n="frissit" m={18} /></button></div>
    <div className="also" style={{ display: 'grid', gap: 10 }}>{v.map((p, i) => <div key={i} className="r"><span className="hf" style={{ width: 92 }}>{n[i]}</span><span className="sav no" style={{ background: '#c9ffe022' }}><i style={{ width: `${p}%`, background: p > 80 ? '#ffb13d' : '#3ee68b' }} /></span><span className="hf szam" style={{ width: 42, textAlign: 'right' }}>{p}%</span></div>)}</div>
  </W>;
}

export function Latogatok({ meret }: WProps) {
  const a = [310, 420, 388, 505, 460, 590, 720], m = [280, 300, 340, 360, 410, 380, 430];
  return <W meret={meret} bg="#2746ff" ink="#ffffff">
    <div className="r" style={{ height: '100%', gap: 18, alignItems: 'stretch' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}><div className="hf">Látogató tegnap</div><div className="t48 f szam" style={{ marginTop: 8 }}>720</div><div className="also hf t13">+67% egy hét alatt</div></div>
      <div className="no r" style={{ gap: 6, alignItems: 'stretch' }} aria-hidden>{a.map((y, i) => <span key={i} style={{ flex: 1, position: 'relative' }}><i style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: `${m[i]! / 7.4}%`, background: '#ffffff3d', borderRadius: 5 }} /><i style={{ position: 'absolute', bottom: 0, left: '22%', width: '56%', height: `${y / 7.4}%`, background: i === 6 ? '#d7ff4d' : '#fff', borderRadius: 4 }} /></span>)}</div>
    </div>
  </W>;
}

export function Tarsas({ meret }: WProps) {
  const l = [['Feladták a csomagod', 'A támogatott játék úton van', '2–4', '90'], ['Klubest csütörtökön', 'Nóra hozza az új kooperatívot', '1–5', '60']] as const;
  return <W meret={meret} bg="#7a1c2e" ink="#fff0df">
    <div className="t17 f">Társasos posta</div>
    <div className="also" style={{ display: 'grid', gap: 9 }}>{l.map(([c, s, f, p]) => <div key={c} className="r" style={{ gap: 10 }}><div className="no"><div className="hf egy">{c}</div><div className="t13 halk egy" style={{ marginTop: 2 }}>{s}</div></div><span className="t13 hf szam" style={{ background: '#fff0df', color: '#7a1c2e', borderRadius: 9, padding: '5px 9px', lineHeight: 1.2, textAlign: 'center' }}>{f} fő<br />{p} perc</span></div>)}</div>
  </W>;
}

const SZAVAK = [['serendipity', 'szerencsés véletlen', 'Pont azt találod, amit nem is kerestél.'], ['hyggelig', 'meghitt, otthonos', 'Dánul: gyertyafény, takaró, barátok.'], ['sobremesa', 'asztalnál maradás', 'Spanyolul: a beszélgetés ebéd után.']] as const;
export function Szo({ meret }: WProps) {
  const [i, setI] = useState(0);
  const [ford, setFord] = useState(false);
  const [sz, j, p] = SZAVAK[i % 3]!;
  return <W meret={meret} bg="#b9e3ff" ink="#0c2b52">
    <div key={`${i}${ford}`} className="fordul no" aria-live="polite"><div className="t34 f" style={{ fontSize: ford ? 28 : 34 }}>{ford ? j : sz}</div><div className="hf" style={{ marginTop: 9, lineHeight: 1.3 }}>{ford ? p : 'Tudod, mit jelent?'}</div></div>
    <div className="r kozt"><button className="gomb" style={{ background: '#0c2b52', color: '#fff' }} onClick={() => setFord(f => !f)}>{ford ? 'Vissza a szóra' : 'Fordítsd meg'}</button><button className="gomb" style={{ border: '2px solid #0c2b52' }} onClick={() => { setI(v => v + 1); setFord(false); }}>Másikat</button></div>
  </W>;
}
