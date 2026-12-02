// Boost X Daily entry (Node 22, standard library only): copies POSTS.json from the repository
// root to /output/POSTS.json and exits 0. The entry itself is the four quote posts named in
// POSTS.json names four posts by @Xeeno_0, each quoting a different @makefunai post and
// carrying the play code makefun-lime-heron-begonia; each quoted post is liked by the same
// account, as the bounty requires. Score: 2 per repost, 2 per quote, 1 per like, summed.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
