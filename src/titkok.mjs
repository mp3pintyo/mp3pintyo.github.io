// Egyszerű szűrő kulcsokra, e-mail-címekre és a saját gép elérési útjaira. Nem helyettesíti az átnézést.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MINTAK = [
  ['API-kulcs', /\b(sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AIza[\w-]{35}|hf_[A-Za-z0-9]{30,}|xox[abprs]-[\w-]{20,}|AKIA[A-Z0-9]{16})\b/g],
  ['titkos kulcs', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
  ['e-mail-cím', /\b[\w.+-]+@(?:gmail|outlook|hotmail|freemail|citromail|icloud|yahoo)\.[a-z]{2,}\b/gi],
  ['helyi elérési út', /\b[A-Z]:[\\/]+Users[\\/]+\w+/g],
];
const SZOVEG = /\.(html?|m?js|tsx?|jsx|css|json|md|txt|svg|xml|ya?ml|env|py|toml)$/i;

export function titkok(ut) {
  if (statSync(ut).isDirectory()) return readdirSync(ut).filter(f => f !== 'node_modules').flatMap(f => titkok(join(ut, f)));
  if (!SZOVEG.test(ut) && !/\.env/.test(ut)) return [];
  const t = readFileSync(ut, 'utf8');
  return MINTAK.flatMap(([mi, re]) => [...t.matchAll(re)].slice(0, 3).map(m => ({ fajl: ut, mi, reszlet: m[0].slice(0, 12) + '…' })));
}
