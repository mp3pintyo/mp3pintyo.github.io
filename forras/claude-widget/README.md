# Claude widgetek: egy mondatból

Magyar nyelvű bemutató oldal a Claude telefonos widgetjeiről (2026. decemberi béta). Nem hivatalos oldal. A widgetek böngészőben futó makettek mintaadatokkal.

## Indítás

- Kész oldal: `dist/index.html`, dupla kattintással is megnyílik (egyetlen fájl, hálózat nélkül működik).
- Fejlesztés: `npm ci`, majd `npm run dev`. Építés: `npm run build`.

## Mit hol írj át

| Mit | Hol |
|---|---|
| Ötletek, kérések, források, a nap megállói, számok, iPhone/Android tábla | `src/content.ts` |
| A „Megépíthető?” tervező szabályai | `src/terv.ts` |
| Oldalszínek, betűk | `src/tokens.css` |
| Elrendezés | `src/page.css` |
| A widgetek | `src/widgets/sajat.tsx` (saját adat), `src/widgets/kapcsolt.tsx` (app, web, Claude) |
| Az ég színei óránként, a nap pályája | `src/scene/sky.ts` |
| A táj (ég, apátság, víz) | `src/scene/shader.ts` |

Új ötlet: írj egy tételt az `OTLETEK` listába. A fal akkor záródik hézag nélkül, ha a kicsi (1), közepes (2) és nagy (4) widgetek területe hattal osztható, ezért a sorrendet is érdemes igazítani.

## Miért ilyen

Három irány volt: **Húzd a napot** (az oldal maga a háttérkép, a nap a csúszka, és minden órában más widget kerül a telefonra), **Hűtőajtó** (mágnesként tologatható widgetek), **Mondatgép** (egy beviteli mező, amely a mondatból widgetet rajzol). Az első nyert, mert a widget értelme az, hogy a megfelelő órában ott van a képernyőn. A mondatgépből lett a „Nem tetszik? Szólj neki” szakasz.

A saját prompt: „Nyári nap a Balatonon, a tihanyi apátság a víz fölött, Füred felől nézve. Ez egy telefon háttérképe, csak most akkora, mint az egész képernyő. A napot meg lehet fogni. Ahogy húzom, reggelből dél lesz, majd az apátság mögött lemegy, és a kis ablakokban felgyullad a fény. Közben a telefonon mindig az a widget van kint, amire abban az órában szükségem van, és mellette az az egyetlen mondat, amelyből elkészült. Olyan legyen, mint egy jó útikönyv borítója: lapos színek, pontos élek. Ha valami nem megy, mondja meg, és mutasson kerülőutat. Ne legyen sötét techoldal lila derengéssel, és ne legyen üres kártyarács sem: minden widget működjön.”

React + TypeScript, mert a 25 widgetnek állapota van. A táj egyetlen WebGL-árnyaló, ezért folytonosan változhat a fénye; képekből csak néhány napszak lenne. WebGL nélkül színátmenet marad.
