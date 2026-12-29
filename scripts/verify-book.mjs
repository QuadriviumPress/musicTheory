import fs from 'node:fs';
import path from 'node:path';
import { root, pages as tocFiles } from '@quadriviumpress/myst-tools/verify';

const errors = [];
for (const file of tocFiles) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (/\{[{%]\s*(?:site|page)\./.test(source)) errors.push(`Legacy Jekyll expression remains in ${file}`);
  if (/(?:^|[('/"=])(?:\.\.\/)*old\//m.test(source)) errors.push(`Legacy old/ path remains in ${file}`);
}

if (tocFiles.length !== 127) errors.push(`Expected 127 site pages, found ${tocFiles.length}`);
if (errors.length) throw new Error(errors.join('\n'));

console.log(`${tocFiles.length} TOC pages are free of Jekyll and old/ leftovers.`);
