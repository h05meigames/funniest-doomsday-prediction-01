// funniest-doomsday-prediction-01 — v3, drafted fresh in this session
// New angle (different from v2's calendar-pages and v1's leap-day):
// Pi Day, March 14 — pi famously never ends. Until it does.
// Draft line (v1 of this session); revised to the final line below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "March 14, 2032 — pi finally runs out of digits, the universe tries to round up, and everything crashes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
