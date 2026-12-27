import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "She typed from 2:13 to 2:17, stopped, and I told the kitchen ceiling fan 'I'm fine.' I never told her.";

// The contest caps a one-liner at 140 characters; ours lands at 102.
const MAX_CHARS = 140;

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`Too long: ${ENTRY.length} chars, cap is ${MAX_CHARS}.`);
}

// The grader hands us a writable output folder; locally we fall back to
// an output/ directory beside this file so a plain `node main.ts` works.
const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), ENTRY, "utf8");

console.log(`entry length: ${ENTRY.length}/${MAX_CHARS}`);
console.log(ENTRY);
