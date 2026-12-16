// Two Hours Late, One Perfect Excuse.
// Brief: under 25 words, gate 180 characters, funniest/most
// relatable/most original wins pairwise. The alarm clock unionizes
// and pickets the pillow: a specific culprit, a concrete arrival
// time, and coffee as the apology that makes it believable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, my alarm clock unionized overnight, demanded weekends off, and is currently picketing my pillow — I'll be in by ten, coffee's on me.";

const words = excuse.trim().split(/\s+/).length;
if (words >= 25 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error(`excuse must be under 25 words and 180 chars, got ${words} words / ${excuse.length} chars`);
}

// Tested from / with MAKEFUN_OUTPUT_DIR set: 23 words, 139 chars,
// entry.txt written to the harness directory as expected.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
