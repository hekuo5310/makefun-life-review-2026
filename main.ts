// Two Stars, Would Nap Again — entry for u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd.
// A critic's pan of the year, pajamas and all.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "2026: a slow-burn drama where the lead kept saying 'next week' until the credits rolled over him still in his pajamas. Two stars, would nap through again.";

const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
