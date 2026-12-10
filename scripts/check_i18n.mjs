// Compares every language pack with en.json.
// Usage: node scripts/check_i18n.mjs        (fails on keys that en.json does not know)
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'frontend/src/i18n');
const en = JSON.parse(readFileSync(join(dir, 'en.json'), 'utf8'));
let bad = false;
for (const f of readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'en.json')) {
  const p = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  const missing = Object.keys(en).filter(k => !(k in p));
  const extra = Object.keys(p).filter(k => !(k in en));
  const done = Object.keys(en).length - missing.length;
  console.log(`${f}: ${done}/${Object.keys(en).length} keys${missing.length ? ' – missing (English is used): ' + missing.join(', ') : ''}`);
  if (extra.length) { bad = true; console.error(`${f}: unknown keys: ${extra.join(', ')}`); }
  if (!p._name) { bad = true; console.error(`${f}: "_name" is required`); }
}
process.exit(bad ? 1 : 0);
