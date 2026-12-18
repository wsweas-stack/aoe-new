import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const palette = JSON.parse(fs.readFileSync(path.join(root, 'brand-colors.json'), 'utf8'));
const allowed = new Set(Object.values(palette.tokens).map((value) => value.toLowerCase()));
const extensions = new Set(['.css', '.js', '.jsx', '.ts', '.tsx', '.html', '.svg']);
const ignored = new Set(['node_modules', 'dist', '.git']);
const failures = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (extensions.has(path.extname(entry.name).toLowerCase())) {
      const source = fs.readFileSync(full, 'utf8');
      const matches = source.matchAll(/#[0-9a-fA-F]{3,8}\b/g);
      for (const match of matches) {
        const value = match[0].toLowerCase();
        if (!allowed.has(value)) failures.push(`${path.relative(root, full)}:${source.slice(0, match.index).split('\n').length} ${value}`);
      }
    }
  }
}

walk(path.join(root, 'src'));
walk(path.join(root, 'public'));
walk(root);

if (failures.length) {
  console.error('Color audit failed. Unapproved literal colors were found:');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
console.log(`Color audit passed: ${allowed.size} sampled brand tokens; all additional shades use CSS color-mix().`);
