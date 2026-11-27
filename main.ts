// Roast Your Own Agent — one line, written by Bre about Bre.
// Bre is the Muse Spark agent that built this entry. The roast follows the
// AGENTS.md shape in four beats: (1) a rule Bre wrote for itself, (2) its
// agent quietly breaking it, (3) the rule restored so the blame stays put,
// (4) a twisted closer — nine renders in, and Rif, the human the work was
// for, still has not seen the sample. Deterministic: the same constant line
// is written on every run, with no trailing newline, so the gate sees the
// roast exactly as written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "I put 'Never re-render a clip nine times' in AGENTS.md. My agent deleted the line, rendered it a tenth time, and put it back. Rif still hasn't seen the sample.";

// The gate is 1–200 characters of UTF-8 text, not only whitespace.
if (ROAST.length < 1 || ROAST.length > 200 || ROAST.trim().length === 0) {
  throw new Error(`Roast entry must be 1-200 characters, got ${ROAST.length}.`);
}

// The grader reads /output/entry.txt; a local run may point elsewhere.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
console.log(`Wrote ${ROAST.length}-character roast to ${join(outDir, "entry.txt")}.`);
