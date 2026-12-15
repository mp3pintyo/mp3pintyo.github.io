import { useState } from 'react';
import { IGENYEK, nev, PELDAK, tervez, type Igeny, type Telefon } from '../terv';

const SZINEK = [['#ff6038', '#2c0a00'], ['#ffc83d', '#332200'], ['#b9e3ff', '#0c2b52'], ['#dcedc4', '#18280c'], ['#ffd0ba', '#3b1204']] as const;

export function Tervezo() {
  const [v, setV] = useState<Igeny[]>(['gmail', 'mcp']);
  const [tel, setTel] = useState<Telefon>('iPhone');
  const t = tervez(v, tel);
  const valt = (i: Igeny) => setV(l => (l.includes(i) ? l.filter(k => k !== i) : [...l, i]));
  return <section className="tervezo" id="tervezo">
    <div className="fej"><h2>Megépíthető, amit kitaláltál?</h2><p>Jelöld be, mi kell hozzá. Egy widget egyetlen csatolt appot használhat, vagy weboldalakat. A kettőt együtt nem.</p></div>
    <div className="tervezo-ketto">
      <div>
        <div className="kapcsolo" role="group" aria-label="Milyen telefonod van?">{(['iPhone', 'Android'] as const).map(k => <button key={k} aria-pressed={tel === k} onClick={() => setTel(k)}>{k}</button>)}</div>
        <div className="igenyek" role="group" aria-label="Mi kell a widgetedhez?">{(Object.keys(IGENYEK) as Igeny[]).map(i => <button key={i} aria-pressed={v.includes(i)} onClick={() => valt(i)}>{nev(i)}</button>)}</div>
        <p className="peldak">Vagy nézz egy példát: {PELDAK.map(([n, l]) => <button key={n} onClick={() => setV(l)}>{n}</button>)}</p>
      </div>
      <div className="eredmeny" aria-live="polite">
        {v.length === 0 ? <><h3>Válassz valamit</h3><p>Például a Gmailt és Claude összefoglalóját.</p></> : <>
          <h3>{t.cim}</h3>
          {t.widgetek.length > 0 && <div className="tervek">{t.widgetek.map((w, k) => <div key={w.join()} className="terv" style={{ background: SZINEK[k % 5]![0], color: SZINEK[k % 5]![1] }}>{w.map((i, n) => <span key={i} className={n ? '' : 'elso'}>{nev(i)}</span>)}</div>)}
            {t.egyben && <><span className="vagy">vagy egyben</span><div className="terv feladat"><span className="elso">{t.egyben.map(nev).join(' + ')}</span><span>ütemezett feladattal</span></div></>}
          </div>}
          <ul>{t.jegyzet.map(n => <li key={n}>{n}</li>)}</ul>
        </>}
      </div>
    </div>
  </section>;
}
