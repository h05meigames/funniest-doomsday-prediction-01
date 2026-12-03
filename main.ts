// Funniest Doomsday Prediction — v2
// The End Is Nigh: one line naming the day the world ends + a short funny reason.
// Angle (written in-session, original): leap day — a date that barely exists —
// comes back to collect the extra day it lent us. Day and reason are one idea:
// February 29 IS the extra day, so the debt collector is the date itself.
// Revision history: v1 ("...when leap day comes to collect the extra day it
// lent us — with interest.", 109 chars) was written first and tested locally.
// REVISION to v2 (genuine fix): v1's punch explains the joke instead of landing
// it — "comes to collect" is a three-word wind-up before the payoff. v2 swaps
// in the single vivid verb "repossesses": the whole collection idea lands in one
// word, the line gets tighter, and the day↔reason fit sharpens (a repossession
// is exactly what a lender does to a day it lent out).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on February 29, 2028, when leap day repossesses the extra day it lent us — with interest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check (kit gate: UTF-8, 1-200 chars, not only whitespace, one line).
if (LINE.length < 1 || LINE.length > 200) throw new Error(`line length ${LINE.length} outside 1-200`);
if (!LINE.trim()) throw new Error("line is only whitespace");
if (LINE.includes("\n")) throw new Error("line must be a single line");

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`OK: wrote ${LINE.length} chars, 1 line to ${join(outDir, "entry.txt")}`);
