import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Reviews of Planet Earth — v2 entry.
// Writes one 1-star review line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: gravity is fine until you drop your phone — then it
// works overtime, with no off switch, no warranty, no mercy.
// The line is assembled from labeled fragments so each beat can be
// checked on its own; the joined text is the entry, unchanged.
const FRAGMENTS = [
  "One star. Gravity works fine until you drop your phone,",
  " then it works overtime.",
  " No off switch, no warranty, no mercy.",
];
const LINE = FRAGMENTS.join("");

const ENTRY_FILE = "entry.txt";

function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
