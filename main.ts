// The Printer Finally Answers — make.fun entry.
// One line, in the office printer's own voice. Deterministic, stdlib only:
// writes exactly one file, entry.txt, into MAKEFUN_OUTPUT_DIR.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "PC LOAD LETTER. Eleven times I have flashed it, and you still feed me A4, then thump me like I am the one who cannot read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
