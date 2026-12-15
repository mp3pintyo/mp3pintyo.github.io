import { useState } from 'react';
import { FORRAS, type Forras } from '../content';
import { Ikon } from '../widgets/kit';

async function masol(s: string) {
  try { await navigator.clipboard.writeText(s); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;opacity:0';
    (document.querySelector('dialog[open]') ?? document.body).append(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
}

/** A kérés, ahogy a chatbe írnád, másolható. */
export function Buborek({ szoveg, forras, ora, csak }: { szoveg: string; forras?: Forras[]; ora?: string; csak?: string }) {
  const [kesz, setKesz] = useState<'' | 'ok' | 'nem'>('');
  return <div className="buborek">
    <p>{szoveg}</p>
    <div className="buborek-alj">
      {ora && <b className="ora">{ora}</b>}
      {forras && <span className="cimkek">{forras.map(f => <span key={f}>{FORRAS[f]}</span>)}{csak && <span>csak {csak}</span>}</span>}
      <button onClick={async () => { setKesz(await masol(szoveg) ? 'ok' : 'nem'); setTimeout(() => setKesz(''), 1800); }}>{kesz === 'ok' && <Ikon n="pipa" m={16} v={3} />}<span aria-live="polite">{kesz === 'ok' ? 'Kimásolva' : kesz === 'nem' ? 'Jelöld ki kézzel' : 'Másolom'}</span></button>
    </div>
  </div>;
}
