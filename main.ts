import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Gold, one year out: real yields can hurt, but reserve buyers offer a sturdier floor than Bitcoin's dependence on risk appetite.";
const characters = Array.from(entry).length;
if (characters < 1 || characters > 140 || !entry.trim() || /[\r\n]/u.test(entry)) {
  throw new Error('Entry must be one nonempty line of 1–140 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(`Characters: ${characters}; words: ${entry.trim().split(/\s+/u).length}`);
