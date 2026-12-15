import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FORRAS, OTLETEK, OTLETKERO, type Forras, type Otlet } from '../content';
import { Buborek } from './Buborek';

type Szuro = 'mind' | 'valaki' | 'Android' | Forras;
const SZUROK: [Szuro, string][] = [['mind', 'Mind'], ['valaki', 'Valaki már megépítette'], ...(Object.entries(FORRAS) as [Forras, string][]), ['Android', 'Csak Androidon']];
const illik = (o: Otlet, s: Szuro) => s === 'mind' || (s === 'valaki' ? !!o.ki : s === 'Android' ? o.csak === 'Android' : o.forras.includes(s));

export function Fal() {
  const [szuro, setSzuro] = useState<Szuro>('mind');
  const [nyitva, setNyitva] = useState<Otlet | null>(null);
  const lap = useRef<HTMLDialogElement>(null);
  const lista = OTLETEK.filter(o => illik(o, szuro));

  const szur = (s: Szuro) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) setSzuro(s);
    else document.startViewTransition(() => flushSync(() => setSzuro(s)));
  };
  const nyit = (o: Otlet) => { flushSync(() => setNyitva(o)); lap.current!.showModal(); };

  return <section className="fal" id="otletek">
    <div className="fej">
      <h2>{OTLETEK.length} ötlet, próbáld ki őket itt</h2>
      <p>Koppints bele bármelyikbe, működnek. A nevükre kattintva megkapod a kérést, amellyel a sajátodat elindíthatod.</p>
    </div>
    <div className="szurok" role="group" aria-label="Szűrés">{SZUROK.map(([k, n]) => <button key={k} aria-pressed={szuro === k} onClick={() => szur(k)}>{n} <small>{OTLETEK.filter(o => illik(o, k)).length}</small></button>)}</div>
    <div className="racs">
      {lista.map(o => <figure key={o.id} className={`cella c-${o.meret}`} style={{ viewTransitionName: `o-${o.id}` }}>
        <o.W meret={o.meret} />
        <figcaption><button onClick={() => nyit(o)} aria-label={`${o.nev}: a kérés és a tudnivalók`}>{o.nev}</button></figcaption>
      </figure>)}
      {szuro === 'mind' && <div className="cella c-l kero" style={{ viewTransitionName: 'o-kero' }}><h3>Nem tudod, mit kérj?</h3><p>Claude ismerheti a csatolt appjaidat és a korábbi beszélgetéseidet. Kérdezd meg őt.</p><Buborek szoveg={OTLETKERO} /></div>}
    </div>
    <dialog ref={lap} className="reszlet" {...{ closedby: 'any' }} onClose={() => setNyitva(null)} aria-labelledby="reszlet-cim">
      {nyitva && <>
        <div className="reszlet-kep"><nyitva.W meret={nyitva.meret} /></div>
        <div className="reszlet-szoveg">
          <h3 id="reszlet-cim">{nyitva.nev}</h3>
          <Buborek szoveg={nyitva.mondat} forras={nyitva.forras} csak={nyitva.csak} />
          <p>{nyitva.hogyan}</p>
          {nyitva.ki && <p className="ki">Nem mi találtuk ki: <a href={nyitva.ki.url} target="_blank" rel="noreferrer">{nyitva.ki.nev}</a>. A rajz itt saját változat.</p>}
          <button className="zar" onClick={() => lap.current!.close()} autoFocus>Bezárom</button>
        </div>
      </>}
    </dialog>
  </section>;
}
