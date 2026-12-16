import { oldalCim, videoCim } from './adat.mjs';

const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const nap = d => new Intl.DateTimeFormat('hu-HU', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d));
const LEJATSZAS = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1v10l8-5z"/></svg>';

/** Közös fejléc-adatok: cím, leírás, megosztási kép. A kep teljes cím. */
export const megosztas = ({ cim, leiras, url, kep }) => `<link rel="canonical" href="${E(url)}">
<meta property="og:type" content="website"><meta property="og:locale" content="hu_HU">
<meta property="og:title" content="${E(cim)}"><meta property="og:description" content="${E(leiras)}">
<meta property="og:url" content="${E(url)}"><meta property="og:image" content="${E(kep)}">
<meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">
<meta name="twitter:card" content="summary_large_image">`;

function sav({ href, kep, fokusz, felirat, video, elso }) {
  const telefonon = fokusz?.replace(/^\d+px(?= )/, '0').replace(/^calc\(100% - \d+px\)/, '100%');
  // A sávok csak a képpel megegyező, egérrel kényelmesebb utat adják; a billentyűzet és a képernyőolvasó a kártya alatti linkeket kapja.
  return `<a class="sav${video ? ' video' : ''}" href="${E(href)}" tabindex="-1" aria-hidden="true"><img src="kepek/${E(kep)}" alt="" width="1280" height="720"${fokusz ? ` style="--p:${E(fokusz)}${telefonon !== fokusz ? `;--t:${E(telefonon)}` : ''}"` : ''}${elso ? (video ? '' : ' fetchpriority="high"') : ' loading="lazy"'}><span>${video ? LEJATSZAS : ''}${E(felirat)}</span></a>`;
}

function kartya(o, i) {
  const elso = i === 0, savok = [];
  if (o.video) savok.push(sav({ href: videoCim(o.video), kep: `video-${o.video.id}.jpg`, fokusz: o.video.fokusz, felirat: `Videó${o.video.hossz ? ' ' + o.video.hossz : ''}`, video: true, elso }));
  for (const n of o.nezetek) savok.push(sav({ href: oldalCim(o, n), kep: n.kep, fokusz: n.fokusz, felirat: n.nev, elso }));
  const egy = o.nezetek.length === 1, nyit = { Játék: 'Játék indítása' };
  const gombok = o.nezetek.map(n => `<a class="gomb" href="${E(oldalCim(o, n))}">${E(egy ? nyit[n.nev] ?? 'Oldal megnyitása' : n.nev)}</a>`).join('');
  const video = o.video ? `<a class="link" href="${E(videoCim(o.video))}">Videó megnézése</a>` : '';
  const forras = o.forras ? `<a class="link" href="${E(o.forras)}">Forráskód</a>` : '';
  const kereses = [o.cim, o.leiras, o.fajta, ...o.nezetek.map(n => n.nev)].join(' ');
  return `<li class="kartya${elso ? ' elso' : ''}${savok.length > 2 ? ' szeles' : ''}" data-fajta="${E(o.fajta)}" data-szoveg="${E(kereses)}" style="view-transition-name:k-${E(o.azonosito)}">
<article>
<div class="savok">${savok.join('')}</div>
<div class="szoveg">
<div><h2>${E(o.cim)}</h2><p class="adat">${E(o.fajta)}, <time datetime="${o.datum}">${nap(o.datum)}</time>${o.video?.tagoknak ? '<br>A videót egyelőre csak a csatorna tagjai látják.' : ''}</p></div>
<div><p>${E(o.leiras)}</p><p class="linkek"><span class="gombok">${gombok}</span>${video}${forras}</p></div>
</div>
</article>
</li>`;
}

export function fooldal({ csatorna: c, cim, oldalak }) {
  const fajtak = [...new Set(oldalak.map(o => o.fajta))].sort((a, b) => a.localeCompare(b, 'hu'));
  const leiras = 'Mp3Pintyo videóihoz készült weboldalak, játékok és mérések egy helyen, kipróbálható formában.';
  return `<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(c.nev)}: oldalak a videókhoz</title>
<meta name="description" content="${leiras}">
<meta name="theme-color" content="#d3e0e3">
${megosztas({ cim: `${c.nev}: oldalak a videókhoz`, leiras, url: cim + '/', kep: cim + '/kepek/megosztas.jpg' })}
<link rel="icon" href="ikon.svg" type="image/svg+xml">
<link rel="preload" href="betu/mona-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stilus.css">
<script type="module" src="fo.js"></script>
</head>
<body>
<header class="fej"><a class="nev" href="./">${E(c.nev)}</a><a class="link" href="${E(c.youtube)}">YouTube-csatorna</a></header>
<main>
<div class="cim"><h1>Megnézted? Próbáld ki.</h1><p>A videóimban bemutatott weboldalak, játékok és mérések egy helyen.<span class="eger"> Vidd az egeret egy képsávra, és kinyílik.</span></p></div>
<form class="szuro" role="search" hidden>
<label>Keresés<input type="search" name="q" autocomplete="off"></label>
<fieldset><legend class="rejtett">Fajta</legend>${['', ...fajtak].map(f => `<label><input type="radio" name="fajta" value="${E(f)}"${f ? '' : ' checked'}><span>${E(f || 'Mind')}</span></label>`).join('')}</fieldset>
<output></output>
</form>
<ul class="lista">
${oldalak.map(kartya).join('\n')}
</ul>
<p class="ures" hidden>Erre nincs találat. <button type="button" class="gomb">Mutasd mindet</button></p>
</main>
<footer><p>${E(c.alcim)}</p><nav aria-label="Elérhetőségek"><a class="link" href="${E(c.youtube)}">YouTube</a><a class="link" href="${E(c.discord)}">Discord</a><a class="link" href="${E(c.patreon)}">Patreon</a><a class="link" href="${E(c.github)}">GitHub</a><a class="link" href="${E(c.forras)}">Az oldal forrása</a></nav></footer>
</body>
</html>`;
}

/** A repóban tárolt oldalak tetejére kerülő sáv. Árnyék-DOM-ban van, ezért nem keveredik az oldal stílusaival. */
export function videosav(o) {
  return `<mp3pintyo-sav style="display:block"><template shadowrootmode="open"><style>
nav{box-sizing:border-box;height:44px;display:flex;align-items:stretch;justify-content:space-between;background:#14211f;font:600 14px/1 system-ui,sans-serif}
a{display:flex;align-items:center;gap:8px;padding:0 18px;color:#fff;text-decoration:none;white-space:nowrap}
a:hover{text-decoration:underline;text-underline-offset:4px}a:focus-visible{outline:3px solid #fff;outline-offset:-5px}
.v{background:#c8300f;padding-left:34px;clip-path:polygon(18px 0,100% 0,100% 100%,0 100%)}svg{width:11px;height:11px;fill:currentColor}
@media(max-width:460px){a{padding:0 12px}.v{padding-left:28px}.h{display:none}}
</style><nav aria-label="Mp3Pintyo"><a href="../">Mp3Pintyo: többi oldal</a>${o.video ? `<a class="v" href="${E(videoCim(o.video))}">${LEJATSZAS}<span>Nézd meg a videót${o.video.hossz ? `<span class="h"> (${E(o.video.hossz)})</span>` : ''}</span></a>` : ''}</nav></template></mp3pintyo-sav>`;
}
export const videosavStilus = '<style>:root{--videosav:44px}@media print{mp3pintyo-sav{display:none!important}}</style>';
