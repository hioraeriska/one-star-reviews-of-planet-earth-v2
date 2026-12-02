import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Reviews of Planet Earth — v2 entry.
// Writes one 1-star review line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: gravity is fine until you drop your phone — then it
// works overtime, with no off switch, no warranty, no mercy.
const LINE =
  "One star. Gravity works fine until you drop your phone, then it works overtime. No off switch, no warranty, no mercy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
