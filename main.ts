// The Dinner Table Argument Line — make.fun entry
// Writes one original one-line dinner-table argument to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, a single line, a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Well-done steak is just beef jerky with better PR, and anyone who orders it should have to chew it in silence.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

console.log(`wrote ${LINE.length} chars to ${OUT}`);
