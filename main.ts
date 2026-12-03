// The End Is Nigh: Funniest Doomsday Prediction
// The program writes exactly one line to /output/entry.txt:
// a specific day the world ends, plus a short funny reason.
// Gate: the file must be UTF-8 text of 1-200 characters, not only whitespace.
// The output directory honours MAKEFUN_OUTPUT_DIR when set (local testing),
// and defaults to /output, where the grader's sandbox expects the entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: tightened the ending — "clocks out at midnight and never comes back"
// lands the joke on the exact moment the date turns, instead of the flatter
// "stops showing up for work", and "so" links the cause to the punchline.
const ENTRY =
  "December 31, 2031 — the calendar runs out of pages, no 2032 was ever printed, so time clocks out at midnight and never comes back.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n");
