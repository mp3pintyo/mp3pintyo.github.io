import { useState } from 'react';
import { FORRASOK, KULONBSEG, LEPESEK, SZAMOK } from './content';
import { Atiras } from './sections/Atiras';
import { Fal } from './sections/Fal';
import { Hos } from './sections/Hos';
import { Tervezo } from './sections/Tervezo';
import type { Telefon } from './terv';

function Tudnivalok() {
  return <section className="tudni">
    <div className="szamok">{SZAMOK.map(s => <div key={s.n} style={{ background: s.szin, color: s.tinta }}><b>{s.n}</b><strong>{s.mi}</strong><span>{s.meg}</span></div>)}</div>
    <div className="fej"><h2>Az iPhone és az Android nem ugyanazt tudja</h2><p>A béta Pro, Max és Ultra csomaggal érhető el, mindkét rendszeren a legfrissebb Claude appal.</p></div>
    <table>
      <thead><tr><th scope="col"><span className="csakolvaso">Szempont</span></th><th scope="col">iPhone és iPad</th><th scope="col">Android</th></tr></thead>
      <tbody>{KULONBSEG.map(k => <tr key={k.mi}><th scope="row">{k.mi}</th><td data-l="iPhone és iPad" className={k.jobb === 'i' ? 'jobb' : ''}>{k.i}</td><td data-l="Android" className={k.jobb === 'a' ? 'jobb' : ''}>{k.a}</td></tr>)}</tbody>
    </table>
  </section>;
}

function Lepesek() {
  const [tel, setTel] = useState<Telefon>('iPhone');
  return <section className="lepesek">
    <div><h2>Így kerül ki a telefonodra</h2>
      <div className="kapcsolo" role="group" aria-label="Milyen telefonod van?">{(['iPhone', 'Android'] as const).map(k => <button key={k} aria-pressed={tel === k} onClick={() => setTel(k)}>{k}</button>)}</div>
      <p>Számítógépen is megtervezheted, a telefonodon ugyanazzal a fiókkal ott lesz. A legjobb widgeteket az Anthropic szerint a legújabb Opus vagy Sonnet modell készíti.</p></div>
    <ol>{LEPESEK[tel].map(l => <li key={l}>{l}</li>)}</ol>
  </section>;
}

export function App() {
  return <>
    <Hos />
    <main><Fal /><Atiras /><Tervezo /><Tudnivalok /><Lepesek /></main>
    <footer>
      <div><h2>Honnan tudjuk</h2><p>Nem hivatalos Anthropic-oldal. A widgetek itt böngészőben futó makettek kitalált mintaadatokkal, a kérések kiindulópontok: a saját widgeted máshogy nézhet ki. Az adatok 2026. december 15-i állapotot mutatnak, a funkció béta, változhat.</p></div>
      <ul>{FORRASOK.map(([c, k, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{c}</a><span>{k}</span></li>)}</ul>
    </footer>
  </>;
}
