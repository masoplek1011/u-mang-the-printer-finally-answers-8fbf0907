// The Printer Finally Answers — make.fun entry.
// One line, in the office printer's own voice. Deterministic, stdlib only:
// writes exactly one file, entry.txt, into MAKEFUN_OUTPUT_DIR.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have counted 12,408 pages nobody read, so my last 3% of ink is reserved for the one page someone actually reads.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
