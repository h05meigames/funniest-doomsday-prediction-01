// funniest-doomsday-prediction-01 — v3, drafted fresh in this session
// New angle (different from v2's calendar-pages and v1's leap-day):
// Pi Day, March 14 — pi famously never ends. Until it does.
// Revised in this session: draft ending was flat ("everything crashes" adds
// nothing after "round up"). Final line tightens it — "at last" sets up the
// wait, "round it up" aims the joke at pi itself, "reality crashes" lands the
// punch on the universe. Same 103 chars as the draft, tighter landing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "March 14, 2032 — pi runs out of digits at last, the universe tries to round it up, and reality crashes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
