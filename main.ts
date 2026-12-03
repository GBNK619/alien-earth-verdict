// One-Star Earth, an Alien's Verdict
// Writes the director-chosen one-line alien review to the output folder.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const verdict =
  "One star. The locals call it 'Earth', charge rent for oxygen, and the weather changes faster than their opinions. Would not visit again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, verdict, "utf8");
// Read-back validation: the file on disk must be byte-identical to the line.
const onDisk = readFileSync(target, "utf8");
if (onDisk !== verdict) {
  throw new Error("entry.txt does not match the verdict line");
}
console.log(`wrote entry.txt (${verdict.length} chars)`);
