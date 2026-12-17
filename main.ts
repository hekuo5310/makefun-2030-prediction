// The Funniest 2030 Prediction in One Line: writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "In 2030 the office printer finally works — it just needs a firmware update, a subscription, and a written apology from whoever unplugged it in 2027.",
];
const entry = lines.join('\n').trim();
if ([...entry].length > 160) throw new Error('too long');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
