import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Sealed gate: entry must be 1-140 chars, at most 20 words, one line.
// Checklist (winner-study rounds 3-4): premise fresh (thirsty plant texts
// owner; NOT the Nov-26 fern-boss premise); text-message shell copied from
// 3AM Fridge winners; concrete countable object (three of my own leaves);
// three beats (7 days -> ate leaves -> cactus witness); kicker 4 words,
// no explanation, strongest word last.
const ENTRY =
  "Seven days without water. I have eaten three of my own leaves. The cactus saw everything.";

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
