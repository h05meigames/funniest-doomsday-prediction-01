// Funniest Doomsday Prediction — v1
// The End Is Nigh: one line naming the day the world ends + a short funny reason.
// Angle (written in-session, original): leap day — a date that barely exists —
// comes back to collect the extra day it lent us. Day and reason are one idea:
// February 29 IS the extra day, so the debt collector is the date itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on February 29, 2028, when leap day comes to collect the extra day it lent us — with interest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check (kit gate: UTF-8, 1-200 chars, not only whitespace, one line).
if (LINE.length < 1 || LINE.length > 200) throw new Error(`line length ${LINE.length} outside 1-200`);
if (!LINE.trim()) throw new Error("line is only whitespace");
if (LINE.includes("\n")) throw new Error("line must be a single line");

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`OK: wrote ${LINE.length} chars, 1 line to ${join(outDir, "entry.txt")}`);
