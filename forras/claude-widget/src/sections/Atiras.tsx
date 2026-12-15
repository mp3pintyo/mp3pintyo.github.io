import { useState } from 'react';
import { Viz } from '../widgets/sajat';

const KERESEK = {
  kave: 'Inkább kávét számoljon', nagyobb: 'Legyen 10 a cél', het: 'Mutasd a hét többi napját is', sotet: 'Legyen sötét', retro: 'Legyen olyan, mint egy régi ébresztőóra',
} as const;
type Keres = keyof typeof KERESEK;

export function Atiras() {
  const [volt, setVolt] = useState<Keres[]>([]);
  const maradt = (Object.keys(KERESEK) as Keres[]).filter(k => !volt.includes(k) && !(k === 'sotet' && volt.includes('retro')));
  const van = (k: Keres) => volt.includes(k);
  return <section className="atiras">
    <div className="atiras-szoveg">
      <h2>Nem tetszik? Szólj neki</h2>
      <p>Nincs szerkesztő és nincs beállítólap. Ugyanabban a chatben megírod, mi legyen más, és az új változat általában magától kicserélődik a telefonodon.</p>
      <div className="chat" aria-live="polite">
        <span className="uzenet">Csinálj egy vízszámláló widgetet</span>
        {volt.map(k => <span key={k} className="uzenet">{KERESEK[k]}</span>)}
      </div>
      <div className="kerhet">
        {maradt.map(k => <button key={k} onClick={() => setVolt(v => [...v, k])}>{KERESEK[k]}</button>)}
        {volt.length > 0 && <button className="ures" onClick={() => setVolt(v => v.slice(0, -1))}>Visszavonom az utolsót</button>}
      </div>
    </div>
    <div className="atiras-kep">
      <Viz meret="l" kave={van('kave')} nagyobb={van('nagyobb')} het={van('het')} sotet={van('sotet')} retro={van('retro')} />
      <div className="atiras-kicsi"><Viz meret="s" kave={van('kave')} nagyobb={van('nagyobb')} sotet={van('sotet')} retro={van('retro')} /><p>Minden méretet megtervez, a kicsit is, a nagyot is.</p></div>
    </div>
  </section>;
}
