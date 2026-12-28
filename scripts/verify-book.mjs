import fs from 'node:fs';
import path from 'node:path';
import { root, pages as tocFiles } from '@quadriviumpress/myst-tools/verify';

const errors = [];
const chapterFiles = fs.readdirSync(path.join(root, 'chapters'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => `chapters/${file}`)
  .sort();
const unlistedChapters = chapterFiles.filter((file) => !tocFiles.includes(file));
if (unlistedChapters.length) errors.push(`Chapters missing from TOC: ${unlistedChapters.join(', ')}`);

for (const file of tocFiles) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (/\{[{%]\s*(?:site|page)\./.test(source)) errors.push(`Legacy Jekyll expression remains in ${file}`);
  if (/(?:^|[('/"=])(?:\.\.\/)*old\//m.test(source)) errors.push(`Legacy old/ path remains in ${file}`);

  const targets = [
    ...[...source.matchAll(/\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g)].map((match) => match[1]),
    ...[...source.matchAll(/^\[[^\]]+\]:\s+(\S+)/gm)].map((match) => match[1]),
    ...[...source.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map((match) => match[1]),
  ];
  for (const rawTarget of targets) {
    if (/^(?:[a-z]+:|\/\/|#)/i.test(rawTarget)) continue;
    const target = rawTarget.replace(/^<|>$/g, '').split(/[?#]/, 1)[0];
    if (!path.extname(target)) continue;
    let decoded = target;
    try {
      decoded = decodeURIComponent(target);
    } catch {
      // MyST will report malformed URL encoding during the strict build.
    }
    const resolved = path.resolve(root, path.dirname(file), decoded);
    if (!fs.existsSync(resolved)) errors.push(`Missing local target in ${file}: ${rawTarget}`);
  }
}

if (tocFiles.length !== 127) errors.push(`Expected 127 site pages, found ${tocFiles.length}`);
if (errors.length) throw new Error(errors.join('\n'));

console.log(`Book structure, ${tocFiles.length} TOC pages, and old/ independence are valid.`);
