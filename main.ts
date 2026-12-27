import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "She typed from 2:13 to 2:17, stopped, and I told the kitchen ceiling fan 'I'm fine.' I never told her.";

const LIMIT = 140;

if (ENTRY.length > LIMIT) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${LIMIT}.`);
}

const fallbackDir = join(dirname(fileURLToPath(import.meta.url)), "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`${ENTRY.length}/${LIMIT} characters`);
console.log(ENTRY);
