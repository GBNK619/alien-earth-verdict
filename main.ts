// One-Star Earth, an Alien's Verdict
// Writes the director-chosen one-line alien review to the output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const verdict =
  "One star. The locals call it 'Earth', charge rent for oxygen, and the weather changes faster than their opinions. Would not visit again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), verdict, "utf8");
console.log(`wrote entry.txt (${verdict.length} chars)`);
