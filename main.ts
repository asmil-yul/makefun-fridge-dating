// Your fridge writes your dating profile, in one line.
//
// Punchline first, then a specific surprising observation, then the
// appliance voice. The brief's examples - wilted greens, three
// mustards, the mystery container - are avoided on purpose. Five
// candidates: three mustards and a yogurt dating the leftovers
// (close to the examples), the crisper as a hospice for good
// intentions (poetic, sad), nine sauces and no main course (neat,
// listy), champagne from 2023 and a cake marked for guests (wistful),
// and this one. The fridge as the only witness to a 2 a.m. handful of
// shredded cheese eaten straight from the bag, rebranded as meal
// prep, is specific, visual, and quietly damning - great listener,
// keeps secrets, and has seen things. That is a dating profile with
// a narrator who knows too much.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Great listener, keeps secrets, and has watched him eat shredded cheese straight from the bag at 2 a.m. and call it meal prep.";

// The gate: a single line, kept at most 160 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < 1 || entry.length > 160) {
    throw new Error(`entry is ${entry.length} chars; the limit is 160`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars)`);
