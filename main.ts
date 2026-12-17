// One-line 2030 prediction entry; writes /output/entry.txt when run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: by 2030 the printer works, but everything around it bills you.
const parts = [
  'In 2030 the office printer finally works — it just needs a firmware',
  'update, a subscription, and a written apology from whoever',
  'unplugged it in 2027.',
];
const entry = parts.join(' ');

const length = [...entry].length;
if (length > 160) throw new Error(`entry is ${length} characters, cap is 160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
