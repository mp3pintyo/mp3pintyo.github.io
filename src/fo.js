// Keresés és szűrés. Nélküle is teljes az oldal, csak a kereső marad rejtve.
const urlap = document.querySelector('.szuro'), kartyak = [...document.querySelectorAll('.kartya')];
const ures = document.querySelector('.ures'), db = urlap.querySelector('output');
const sima = s => s.toLocaleLowerCase('hu').normalize('NFD').replace(/\p{M}/gu, ''); // „jatek” is megtalálja a játékot

function szur() {
  const a = new FormData(urlap), fajta = a.get('fajta'), szavak = sima(a.get('q')).split(/\s+/).filter(Boolean);
  let n = 0;
  for (const k of kartyak) {
    const t = sima(k.dataset.szoveg), jo = (!fajta || k.dataset.fajta === fajta) && szavak.every(s => t.includes(s));
    k.hidden = !jo; n += jo;
  }
  ures.hidden = n > 0;
  db.textContent = fajta || szavak.length ? `${n} találat` : '';
}
const indit = () => document.startViewTransition ? document.startViewTransition(szur) : szur();
urlap.addEventListener('input', e => e.target.type === 'search' ? szur() : indit());
urlap.addEventListener('submit', e => e.preventDefault());
ures.querySelector('button').addEventListener('click', () => { urlap.reset(); szur(); urlap.q.focus(); });
urlap.hidden = false;
szur(); // a böngésző visszalépéskor visszatöltheti a mezőket
