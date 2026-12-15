# mp3pintyo.github.io

A [Mp3Pintyo](https://www.youtube.com/@pinterzsoltai) YouTube-csatorna videóihoz készült weboldalak, játékok és mérések közös oldala. Minden tétel egy kártya: az első képsáv a videó, a többi a hozzá tartozó oldal.

## Új oldal felvétele

Egyszer, a legelső használat előtt: `npm ci` (Node 22 vagy újabb, telepített Chrome kell hozzá).

Ha az oldal ide kerüljön (egy `.html` fájl vagy egy kész, megépített mappa):

```powershell
npm run uj -- --azonosito uj-oldal --mappa "D:\AI\Valami\dist" --video https://youtu.be/XXXXXXXXXXX --cim "Cím" --leiras "Egy-két mondat." --fajta Bemutató
```

Ha máshol fut, elég a címe (`--mappa` helyett):

```powershell
npm run uj -- --azonosito uj-oldal --url https://valami.pintereste.hu/ --video https://youtu.be/XXXXXXXXXXX --cim "Cím" --leiras "Egy-két mondat." --fajta Játék
```

A parancs letölti a videó bélyegképét, lefotózza az oldalt, és beírja a tételt a `videok.json`-ba. További kapcsolók: `--kep sajat.png` (saját kép fotózás helyett), `--varas 20` (ennyi másodpercet várjon a fotó előtt), `--datum 2026-12-15`, `--nev Játék` (a képsáv felirata), `--forras https://github.com/...`, `--csere` (meglévő tétel felülírása).

Megnézés a saját gépen: `npm run dev`, majd http://127.0.0.1:8788/

## Ha egy videó megváltozik

`npm run frissit`: újra letölti a bélyegképeket és a hosszakat, leveszi a „csak tagoknak” jelzést a nyilvánossá vált videókról, és frissíti a főoldal megosztási képét. A hosszhoz és a jelzéshez `yt-dlp` kell, nélküle csak a képek frissülnek.

## Mit hol írj át

| Mit | Hol |
|---|---|
| Címek, leírások, linkek, dátumok, csatornalinkek | `videok.json` |
| Melyik része látszódjon egy képnek a keskeny sávban | `videok.json`, `fokusz` (`"0% 50%"` a bal széle, `"100% 50%"` a jobb) |
| Több sáv egy kártyán | `videok.json`, több elem a `nezetek` listában |
| Színek, méretek | `src/stilus.css` eleje |
| A főoldal szövege, a videósáv | `src/sablon.mjs` |
| A feltöltött oldalak | `oldalak/<azonosito>/` |
| Az oldalak szerkeszthető forrása | `forras/<azonosito>/` |

Az építés (`npm run build`) a feltöltött oldalak tetejére keskeny sávot tesz a videó és a többi oldal linkjével, és megosztási adatokat ír a fejlécbe. Az `oldalak/` mappában lévő eredetihez nem nyúl. Ha egy oldal a teljes képernyőt kitölti, a magasságából vonja le a sávot: `calc(100svh - var(--videosav, 0px))`.

## Tudnivalók

- Minden, ami ide kerül, **nyilvános**. Az építés megáll, ha ismert formájú kulcsot, magán-e-mail-címet vagy `C:\Users\...` útvonalat talál, de ez nem helyettesíti az átnézést.
- Az `azonosito` ne egyezzen olyan repó nevével, amelynek saját weboldala van (például `LivingPainting`), mert ugyanarra a címre kerülnének.
- Claude-artifactból a connectort használó, Claude-ot kérdező vagy adatot mentő részek itt nem működnek.
- Egy GitHub Pages-oldal legfeljebb 1 GB lehet. Videófájl ne kerüljön ide.
- Betűkészlet: Mona Sans, SIL Open Font License (`src/betu/LICENSE`).
