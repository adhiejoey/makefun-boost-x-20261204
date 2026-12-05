// Boost-X entry for make.fun (Node 22, standard library only).
//
// The entry itself is four posts on X, all from one public account,
// each one a quote of a different @makefunai post from the bounty pool,
// carrying @makefunai and one of the entrant's play codes. This program
// does the only thing a program has to do here: hand POSTS.json over to
// the grader by copying it from the repository into the output folder,
// twice, byte-identical, exiting 0. Nothing it writes is scored — the
// house reads POSTS.json from the repository and the posts' reposts,
// quotes and likes straight from X.
//
// Rehearsal outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Where the repository lives and where the graded output goes. The
// grader mounts them at /bot and /output; the two environment variables
// let the same program run from a plain checkout for rehearsal.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The list we hand in. Read it once so a missing or broken file fails
// loudly here instead of silently shipping an empty output folder.
const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

if (!existsSync(SOURCE)) {
  console.error(`POSTS.json not found in ${BOT_DIR}`);
  process.exit(1);
}

let listed: unknown;
try {
  listed = JSON.parse(readFileSync(SOURCE, 'utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (listed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${Array.isArray(posts) ? posts.length : 'no list'}`);
  process.exit(1);
}
for (const address of posts) {
  if (typeof address !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(address)) {
    console.error(`Not a post address: ${String(address)}`);
    process.exit(1);
  }
}

// Hand the list over, byte for byte. A plain copy keeps the bytes
// identical across the grader's two runs, which is the whole contract.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`Could not copy POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`Wrote ${posts.length} post address(es) to ${TARGET}`);
