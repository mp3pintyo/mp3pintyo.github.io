import type { ComponentType } from 'react';
import type { Meret, WProps } from './widgets/kit';
import * as S from './widgets/sajat';
import * as K from './widgets/kapcsolt';

/* Minden szöveg, ötlet, szám és forrás itt írható át. A tények a 2026. december 14–15-i hivatalos leírásokból valók. */

export type Forras = 'sajat' | 'web' | 'app' | 'claude' | 'feladat' | 'hely';
export const FORRAS: Record<Forras, string> = {
  sajat: 'Saját adat', web: 'Weboldal', app: 'Csatolt app', claude: 'Claude válasza', feladat: 'Ütemezett feladat', hely: 'Helyzet',
};

export interface Otlet {
  id: string; nev: string; meret: Meret; W: ComponentType<WProps>; mondat: string; forras: Forras[]; hogyan: string;
  csak?: 'Android'; ki?: { nev: string; url: string };
}
const x = (ki: string, id: string) => `https://x.com/${ki}/status/${id}`;
const BEJELENTES = x('claudeai', '2132534213522149429');
const HIVATALOS = { nev: 'az Anthropic példája', url: 'https://claude.com/resources/articles/make-widgets' };
const VITICCI = { nev: 'Federico Viticci, MacStories', url: 'https://www.macstories.net/ios/a-closer-look-at-claudes-personal-widgets-for-ios/' };

// A sorrend úgy van kirakva, hogy a fal 2, 4 és 6 oszlopban is hézag nélkül záródjon.
export const OTLETEK: Otlet[] = [
  { id: 'akna', nev: 'Aknakereső', meret: 'l', W: S.Akna, forras: ['sajat'], ki: { nev: '@fuzz_loop az X-en', url: BEJELENTES },
    mondat: 'Csinálj egy aknakeresőt nagy widgetnek, 8×8-as táblával, zászlózással és új játék gombbal.',
    hogyan: 'Nem kell hozzá semmilyen kapcsolat. Minden koppintás után újrarajzolja magát, az állást a telefon őrzi.' },
  { id: 'viz', nev: 'Vízszámláló', meret: 's', W: S.Viz, forras: ['sajat'],
    mondat: 'Csinálj egy vízszámláló widgetet, napi 8 pohárral. A háttér teljen meg vízzel, ahogy iszom.',
    hogyan: 'A legjobb első próbálkozás, mert semmit nem kell engedélyezni. Emlékeztetni nem tud, a widget nem küld értesítést.' },
  { id: 'hold', nev: 'Holdfázis', meret: 's', W: S.Hold, forras: ['sajat'],
    mondat: 'Egy kis widgeten mutasd a ma esti holdfázist, és hogy hány százaléka látszik.',
    hogyan: 'Puszta számítás a dátumból, ezért net nélkül is megy. Itt az oldalon is a mai holdat látod.' },
  { id: 'tabla', nev: 'Eredményjelző', meret: 'm', W: S.Tabla, forras: ['sajat'], ki: HIVATALOS,
    mondat: 'Csinálj egy retró eredményjelző táblát pingponghoz, két csapattal, nagy világító számokkal.',
    hogyan: 'Koppintásra nő a pont. Az állás csak ezen a telefonon van meg, másik eszközre nem megy át.' },
  { id: 'utazas', nev: 'Utazásig', meret: 'm', W: S.Nyaralas, forras: ['sajat'],
    mondat: 'Számold a napokat július 4-ig, amikor a Balatonra indulunk, és legyen mellette egy kipipálható lista.',
    hogyan: 'Nincs mit engedélyezni és nincs mi elromoljon. A dátumot a kérésbe írod, beállítólap nincs a widgeten.' },
  { id: 'advent', nev: 'Karácsonyig', meret: 'l', W: S.Advent, forras: ['sajat'], ki: { nev: '@ben_agents, a TestingCatalog cikkében', url: 'https://www.testingcatalog.com/claude-builds-custom-home-screen-widgets-on-ios-and-android/' },
    mondat: 'Számolj vissza karácsonyig egy adventi ráccsal, alatta az ajándékokkal, amiket még meg kell vennem.',
    hogyan: 'Az eredeti is egyetlen mondatból készült. A rács naponta magától telik.' },
  { id: 'edzes', nev: 'Heti edzés', meret: 'm', W: S.Edzes, forras: ['sajat'], ki: { nev: 'Aditya Nanda Tri Prakoso, Medium', url: 'https://adityanandaaa.medium.com/i-was-curious-about-claudes-new-iphone-widgets-68e62bfbd338' },
    mondat: 'Mutasd izomcsoportonként a heti sorozataimat a célhoz képest, és mondd meg, mi van soron.',
    hogyan: 'A szerző a chatbe másolja be az edzést, Claude onnan frissíti a widgetet. Az edzésappok többsége közvetlenül nem köthető be.' },
  { id: 'tarsas', nev: 'Társasos posta', meret: 'm', W: K.Tarsas, forras: ['feladat'],
    mondat: 'Reggelente gyűjtsd ki a társasos leveleimet, és írd melléjük a játékosszámot és a játékidőt.',
    hogyan: 'Két forrás kell hozzá, ezért ütemezett feladat rakja össze. A játékadatbázist saját távoli connector adhatja, mert kulcsot a widget nem használ.' },
  { id: 'allapot', nev: 'Működik az API?', meret: 's', W: K.Allapot, forras: ['web'], ki: { nev: 'az Apidog leírása', url: 'https://apidog.com/blog/claude-widgets/' },
    mondat: 'Olvasd a status.claude.com állapotát. Legyen zöld, ha minden jó, sárga vagy piros, ha baj van.',
    hogyan: 'Bármely állapotoldallal megy, amelyik kulcs nélkül ad adatot.' },
  { id: 'foto', nev: 'Fotós napok', meret: 'm', W: K.Foto, forras: ['web'], ki: { nev: '@fxgeek az X-en', url: x('fxgeek', '2132636234811883881') },
    mondat: 'Vess össze több időjárás-előrejelzést, és jelöld kamerával a napokat, amikor jó fény lesz fotózni.',
    hogyan: 'Az eredeti azt nézi, miben egyeznek az előrejelzések, és a szerző saját szempontjai szerint dönt. A szabályt te adod.' },
  { id: 'bevasarlas', nev: 'Bevásárlólista', meret: 'l', W: K.Bevasarlas, forras: ['sajat', 'claude'], csak: 'Android', ki: { nev: '@claudeai az X-en', url: BEJELENTES },
    mondat: 'Legyen egy bevásárlólistám, amibe beleírok, te pedig polcok szerint rendezed.',
    hogyan: 'Beírni csak Androidon lehet, egyszerre 500 karaktert. iPhone-on előre megadott tételeket pipálhatsz.' },
  { id: 'noveny', nev: 'Szomjas fikusz', meret: 's', W: S.Noveny, forras: ['sajat'],
    mondat: 'Legyen egy fikuszom a kezdőképernyőn, ami lekókad, ha négy napja nem öntöztem az igazit.',
    hogyan: 'A rajz az utolsó öntözés idejéből áll elő. Ugyanígy működhet kovásszal, szűrőcserével vagy a kutya féregtelenítőjével.' },
  { id: 'meeting', nev: 'Következő megbeszélés', meret: 'm', W: K.Megbeszeles, forras: ['app', 'claude'], ki: HIVATALOS,
    mondat: 'Mutasd a következő megbeszélésemet, mit kell tudnom róla, és legyen rajta belépés gomb.',
    hogyan: 'A naptárat csatolt appként éri el, a tudnivalókat Claude szedi ki. A gomb a hívás linkjét nyitja meg.' },
  { id: 'strand', nev: 'Mehetek a vízre?', meret: 'm', W: K.Strand, forras: ['web', 'hely'],
    mondat: 'Mondd meg egy szóval, kimehetek-e SUP-pal: 25 km/h szél felett nem. Mutasd, mikor áll el.',
    hogyan: 'iPhone-on a helyzetedet is használhatja, Androidon a várost kell megadnod. Óránként frissülhet, ezért a parton a hivatalos viharjelzés számít.' },
  { id: 'levelek', nev: 'Válaszra váró levelek', meret: 'm', W: K.Levelek, forras: ['app', 'claude'], ki: { nev: 'az Anthropic filmje', url: 'https://www.youtube.com/watch?v=Vyf_xvsn4Os' },
    mondat: 'Mutasd a leveleket, amikre még nem válaszoltam, és egy koppintásra írj hozzájuk piszkozatot.',
    hogyan: 'A Gmail egy csatolt app. A gomb piszkozatot ment, elküldeni te küldöd el.' },
  { id: 'hirek', nev: 'Hírek egy mondatban', meret: 'l', W: K.Hirek, forras: ['web', 'claude'], ki: VITICCI,
    mondat: 'Olvasd be a kedvenc oldalam RSS-ét, mutasd a négy legfrissebb címet, és foglald össze egy mondatban.',
    hogyan: 'Koppintásra a cikk nyílik meg. Van kivétel: a Redditet egyetlen widget sem olvashatja.' },
  { id: 'teendok', nev: 'Teendők', meret: 'm', W: K.Teendok, forras: ['app'], ki: VITICCI,
    mondat: 'Mutasd a mai teendőimet színkóddal, és ha kipipálok egyet, legyen kész az appban is.',
    hogyan: 'Engedélyezéskor látod, hogy a gombok írhatnak-e az appba. Viticci így pipálja a saját emlékeztetőit.' },
  { id: 'latogatok', nev: 'Látogatók reggel 8-kor', meret: 'm', W: K.Latogatok, forras: ['app'], ki: { nev: '@halfmage az X-en', url: x('halfmage', '2132585926110879893') },
    mondat: 'Minden reggel 8-kor hozd a weboldalam tegnapi látogatóit, a múlt héthez hasonlítva.',
    hogyan: 'Az eredetiben egy saját MCP-szerver adja a számokat, távoli connectorként bekötve.' },
  { id: 'szerver', nev: 'Géptermi őr', meret: 'm', W: K.Szerver, forras: ['app'], ki: VITICCI,
    mondat: 'Mutasd az otthoni gépem terhelését a saját connectoromon át, frissítés gombbal.',
    hogyan: 'A gépen futó szervert távoli connectorként kell elérhetővé tenni. Viticci egy egész géppark állapotát figyeli így.' },
  { id: 'szo', nev: 'Szókártya', meret: 'm', W: K.Szo, forras: ['claude'],
    mondat: 'Adj minden nap egy szót, aminek nincs jó magyar megfelelője. Koppintásra forduljon meg a kártya.',
    hogyan: 'A szót Claude találja ki. Naponta egy válasz elég hozzá a 30-ból.' },
  { id: 'komp', nev: 'Következő komp', meret: 'm', W: S.Komp, forras: ['sajat'], ki: { nev: '@oikon48 tokiói menetrendje', url: x('oikon48', '2132675686473302444') },
    mondat: 'Itt a komp menetrendje. Mutasd, hány perc múlva megy a következő, és legyen visszaút gomb.',
    hogyan: 'A menetrendet beilleszted a chatbe, onnantól az óra számol. Egy japán fejlesztő a Jamanote-vonallal csinált ilyet.' },
  { id: 'rendelesek', nev: 'Rendelések', meret: 'l', W: K.Rendelesek, forras: ['app', 'claude'], csak: 'Android', ki: HIVATALOS,
    mondat: 'Mutasd a webshopom rendeléseit a Google-táblázatomból, és hadd kérdezzek rájuk a widgetben.',
    hogyan: 'A lista görgethető, és szabadon kérdezhetsz, de csak Androidon. Minden kérdés egy választ fogyaszt a napi 30-ból, a lista frissítése nem.' },
  { id: 'kifoz', nev: 'Ki főz ma?', meret: 's', W: S.KiFoz, forras: ['sajat'],
    mondat: 'Sorsold ki egy gombnyomásra, ki főz ma: Anna, Marci, Zsófi vagy Papa. Ugyanaz kétszer ne jöjjön.',
    hogyan: 'A neveket a kérésbe írod. Ebből lehet döntéshozó bármihez: film, túra, ki viszi le a kutyát.' },
  { id: 'reggel', nev: 'Reggeli eligazítás', meret: 'l', W: K.Reggel, forras: ['feladat'],
    mondat: 'Minden reggel 6-ra foglald össze a naptáramat, a leveleimet és az időjárást egy nagy widgeten.',
    hogyan: 'Ütemezett feladat készíti, ezért több appot is összefésülhet. Minden futás a csomagod keretéből megy.' },
  { id: 'arfolyam', nev: 'Euróárfolyam', meret: 's', W: K.Arfolyam, forras: ['web'],
    mondat: 'Mutasd az euró árfolyamát forintban, a változást tegnap óta és az elmúlt hét vonalát.',
    hogyan: 'Olyan nyilvános forrás kell hozzá, amelyik nem kér kulcsot. Kereskedni kevés, mert 15–60 percenként frissül.' },
];
export const otlet = (id: string) => OTLETEK.find(o => o.id === id)!;

/** A nap megállói: mikor, melyik widget a fő, és mi van mellette a képernyőn. */
export const MEGALLOK = [
  { t: 6.25, id: 'reggel', kicsi: ['viz', 'hold'] },
  { t: 8.1, id: 'komp', kicsi: ['viz', 'noveny'] },
  { t: 9.8, id: 'meeting', kicsi: ['allapot', 'viz'] },
  { t: 12.5, id: 'levelek', kicsi: ['viz', 'arfolyam'] },
  { t: 15.2, id: 'strand', kicsi: ['noveny', 'viz'] },
  { t: 17.6, id: 'bevasarlas', kicsi: ['viz', 'arfolyam'] },
  { t: 19.6, id: 'tabla', kicsi: ['viz', 'hold'] },
  { t: 22.4, id: 'akna', kicsi: ['hold', 'viz'] },
] as const;

export const SZAMOK = [
  { n: '15–60', mi: 'perc két frissítés között', meg: 'Az időpontot a telefon dönti el, éjjel ritkább.', szin: '#ffc83d', tinta: '#332200' },
  { n: '1', mi: 'csatolt app widgetenként', meg: 'Több forrást egy ütemezett feladat tud összerakni.', szin: '#0d4a44', tinta: '#eafff6' },
  { n: '30', mi: 'Claude‑válasz naponta, widgetenként', meg: 'Csak az számít, amikor Claude ír vagy összefoglal valamit. Számlálóhoz, játékhoz vagy egy app adatainak kiírásához nem kell.', szin: '#ff6038', tinta: '#2c0a00' },
  { n: '7', mi: 'napig megy az app nélkül', meg: 'Ha addig nem nyitod meg, szünetelnek a Claude-ból és az appokból jövő frissítések.', szin: '#b9e3ff', tinta: '#0c2b52' },
] as const;

export const KULONBSEG: { mi: string; i: string; a: string; jobb: 'i' | 'a' | null }[] = [
  { mi: 'Mi kell hozzá', i: 'iOS vagy iPadOS 26.4-től', a: 'Android 12-től, WebView 140-nel', jobb: null },
  { mi: 'Görgethető lista', i: 'Nincs, lapozó gombok vannak', a: 'Van', jobb: 'a' },
  { mi: 'Írás a widgetbe', i: 'Nincs, csak gombok és pipák', a: 'Van, egyszerre 500 karakter', jobb: 'a' },
  { mi: 'Küldés másik appból', i: 'Nincs', a: 'Van, a megosztás menüből', jobb: 'a' },
  { mi: 'A háttérkép színei', i: 'Nincs', a: 'Követi, ha kéred', jobb: 'a' },
  { mi: 'A helyzeted', i: 'Van, kb. 1 km-re kerekítve', a: 'Nincs, a várost add meg', jobb: 'i' },
  { mi: 'Máshol is látszik', i: 'A kicsi widget StandBy módban, CarPlayben és iPad zárolási képernyőn is', a: 'Csak a kezdőképernyőn', jobb: 'i' },
];

export const LEPESEK = {
  iPhone: [
    'Frissítsd a Claude appot, és kérj egy widgetet egy sima chatben. Inkognitóban nem megy.',
    'Nyisd meg egyszer az appot a telefonon. Ha a widget appot vagy weboldalt használ, engedélyezd.',
    'Tartsd nyomva a kezdőképernyőt, majd Szerkesztés, Widget hozzáadása, Claude.',
    'Lapozz a Widgets nevűig a kívánt méretben, és add hozzá.',
    'A megnyíló lapon válaszd ki a sajátodat.',
  ],
  Android: [
    'Frissítsd a Claude appot, és kérj egy widgetet egy sima chatben. Inkognitóban nem megy.',
    'Ha a chatben megjelenő kártya engedélyt kér, add meg neki.',
    'Válassz méretet, és koppints a kezdőképernyőhöz adás gombra.',
    'Hagyd jóvá, amikor a telefon rákérdez.',
    'Átméretezni a widget szélét húzva tudod.',
  ],
} as const;

export const FORRASOK = [
  ['Make your own phone widgets with Claude', 'Anthropic', 'https://claude.com/resources/articles/make-widgets'],
  ['Súgócikk: widgetek iPhone-on', 'Claude Help Center', 'https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios'],
  ['Súgócikk: widgetek Androidon', 'Claude Help Center', 'https://support.claude.com/en/articles/18999073-make-your-own-home-screen-widgets-with-claude-for-android'],
  ['Introducing widgets on iOS, videó', 'YouTube, Claude', 'https://www.youtube.com/watch?v=Vyf_xvsn4Os'],
  ['Introducing widgets on Android, videó', 'YouTube, Claude', 'https://www.youtube.com/watch?v=_T-8fcJO9K8'],
  ['Kipróbálás és saját widget, videó', 'YouTube, Brock Mesarich', 'https://www.youtube.com/watch?v=osHnBdnlpXY'],
  ['A Closer Look at Claude’s Personal Widgets', 'MacStories', VITICCI.url],
  ['A bejelentés és a válaszok', 'X, @claudeai', BEJELENTES],
  ['A funkció egyik fejlesztőjének bejegyzése', 'X, @zats', x('zats', '2132534566049194364')],
  ['Scraperek figyelése widgettel', 'DEV, Ayan Pahwa', 'https://dev.to/extractdata/i-built-a-claude-iphone-widget-from-one-prompt-to-watch-my-web-scrapers-cng'],
] as const;

export const OTLETKERO = 'Nézd át a csatolt appjaimat és amit tudsz rólam, és javasolj öt widgetet. Mindegyiknél írd le, mit mutat, honnan veszi az adatot, és naponta hányszor nézném meg. Rendezd hasznosság szerint, és ne építs semmit, amíg nem választok.';
