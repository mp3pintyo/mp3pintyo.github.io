/* A tervező szabályai a súgócikkekből: egy widget egy csatolt appot VAGY weboldalakat használhat, mellé Claude-ot és saját adatot. */

export type Telefon = 'iPhone' | 'Android';
export const IGENYEK = {
  gmail: ['Gmail', 'app'], naptar: ['Google Naptár', 'app'], tabla: ['Google Táblázatok', 'app'], mcp: ['A gépemen futó MCP', 'app'],
  ido: ['Időjárás, hírek', 'web'], hely: ['Ahol éppen vagyok', 'web'],
  claude: ['Claude összefoglalója', 'extra'], pipa: ['Pipálás, számlálás', 'extra'], iras: ['Szöveg beírása', 'extra'],
  bank: ['Bank, edzésapp', 'nem'], kulcs: ['Kulcsos API', 'nem'], fotok: ['Fotóim, Apple Egészség', 'nem'], hang: ['Értesítés, hang', 'nem'], oszt: ['Elküldöm másnak', 'nem'],
} as const;
export type Igeny = keyof typeof IGENYEK;
export const nev = (i: Igeny) => IGENYEK[i][0];
const fajta = (i: Igeny) => IGENYEK[i][1];

export const PELDAK: [string, Igeny[]][] = [
  ['Társasos levelek játékadatokkal', ['gmail', 'mcp']],
  ['Megbeszélés, röviden', ['naptar', 'claude']],
  ['Naptár és időjárás', ['naptar', 'ido']],
  ['Bankszámlám állása', ['bank']],
];

export interface Terv { cim: string; jo: 'igen' | 'reszben' | 'nem'; widgetek: Igeny[][]; egyben: Igeny[] | null; jegyzet: string[] }

export function tervez(v: Igeny[], tel: Telefon): Terv {
  const j: string[] = [];
  let tiltott = v.filter(i => fajta(i) === 'nem');
  if (tel === 'Android' && v.includes('hely')) { tiltott = [...tiltott, 'hely']; j.push('Androidon a widget nem látja a helyzetedet. Írd bele a kérésbe a várost.'); }
  if (tel === 'iPhone' && v.includes('iras')) { tiltott = [...tiltott, 'iras']; j.push('iPhone-on nem lehet a widgetbe írni. Kérj gombokat, vagy írd meg az új tételt a chatben.'); }
  const jok = v.filter(i => !tiltott.includes(i));
  const appok = jok.filter(i => fajta(i) === 'app'), web = jok.filter(i => fajta(i) === 'web'), extra = jok.filter(i => fajta(i) === 'extra');

  const csoport = [...appok.map(a => [a]), ...(web.length ? [web] : [])];
  const widgetek = csoport.length ? csoport.map((c, k) => (k ? c : [...c, ...extra])) : extra.length ? [extra] : [];
  const egyben = csoport.length > 1 ? [...appok, ...web.filter(w => w !== 'hely'), ...extra.filter(e => e === 'claude')] : null;

  if (v.includes('mcp')) j.push('A telefon nem éri el a gépeden futó szervert. Tedd elérhetővé távoli connectorként, és add hozzá a Claude-fiókodhoz.');
  if (v.includes('bank')) j.push('A pénzügyi, egészségügyi és edzésappok többsége nem köthető be. Kerülőút: ha az adat e-mailben jön vagy táblázatban van, onnan kiolvasható.');
  if (v.includes('kulcs')) j.push('Widgetbe ne tegyél API-kulcsot. A kulcsos szolgáltatást saját távoli connector mögé rejtheted.');
  if (v.includes('fotok')) j.push('A telefon saját appjaiba nem lát bele. Amit felhős appként csatolsz a Claude-hoz, azt viszont eléri.');
  if (v.includes('hang')) j.push('A widget nem csörög és nem küld értesítést. Ébresztőhöz marad az Óra app.');
  if (v.includes('oszt')) j.push('Widgetet még nem lehet megosztani. A kérést viszont elküldheted, és a másik is elkészíttetheti a sajátját.');
  if (v.includes('claude')) j.push('Egy widget eszközönként napi 30 választ kérhet Claude-tól, és ez a csomagod keretéből megy. Az adatok beolvasása ebbe a 30-ba nem számít bele.');
  if (egyben) j.push('Az ütemezett feladat egyben hozza az adatokat, de csak akkor frissül, amikor lefut.');

  const jo = !widgetek.length ? 'nem' : tiltott.length ? 'reszben' : 'igen';
  const db = widgetek.length;
  const cim = jo === 'nem' ? 'Ez így nem megy' : jo === 'reszben' ? 'Egy része megy' : db === 1 ? 'Megy, egy widgetben' : `Megy, ${db === 2 ? 'két' : db === 3 ? 'három' : db === 4 ? 'négy' : 'öt'} widgetben`;
  return { cim, jo, widgetek, egyben, jegyzet: j };
}
