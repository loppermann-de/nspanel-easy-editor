// Builds the single panel module that Home Assistant loads.
// Usage: node scripts/build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');

// Every frontend/src/i18n/<code>.json becomes a selectable language.
const i18nDir = 'frontend/src/i18n';
const packs = {};
for (const f of readdirSync(join(root, i18nDir)).filter(f => f.endsWith('.json')).sort()) {
  packs[f.replace(/\.json$/, '')] = JSON.parse(read(`${i18nDir}/${f}`));
}
if (!packs.en) throw new Error('en.json is required (fallback language)');

const out = [
  '/* NSPanel Easy Editor – built file, do not edit. Sources: frontend/src. */',
  '/* Includes js-yaml 4.1.0 (MIT, https://github.com/nodeca/js-yaml). */',
  'const YAML = (() => {',
  read('frontend/vendor/js-yaml.mjs.part'),
  'return jsYaml;',
  '})();',
  `const I18N = ${JSON.stringify(packs)};`,
  `const LAYOUTS = ${read('frontend/src/layouts.json')};`,
  read('frontend/src/assets.js'),
  read('frontend/src/editor.js'),
].join('\n');

const target = join(root, 'custom_components/nspanel_easy_editor/frontend/nspanel-easy-editor.js');
writeFileSync(target, out);
console.log(`wrote ${target} (${(out.length / 1024).toFixed(0)} KB, languages: ${Object.keys(packs).join(', ')})`);
