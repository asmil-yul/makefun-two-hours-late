// Two Hours Late, One Perfect Excuse.
// Brief: under 25 words, gate 180 characters, funniest/most
// relatable/most original wins pairwise. Revised after rubric
// research: one sharp idea instead of stacked metaphors — he
// negotiated with the alarm in his sleep and signed a treaty,
// then lands it with a concrete arrival time and coffee.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Boss, my alarm went off; I negotiated in my sleep and apparently signed a two-hour peace treaty. In by ten, coffee's on me.";

const words = excuse.trim().split(/\s+/).length;
if (words >= 25 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error(`excuse must be under 25 words and 180 chars, got ${words} words / ${excuse.length} chars`);
}

// Tested from / with MAKEFUN_OUTPUT_DIR set: 23 words, 123 chars,
// entry.txt written to the harness directory as expected.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
