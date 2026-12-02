import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-140 chars, at most 20 words,
// one line — just what appears on the owner's phone.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

// Winner-study rounds 3-4: premise fresh (thirsty plant texts owner after a
// week without water; NOT the Nov-26 fern-boss premise). Text-message shell
// copied from the 3AM Fridge winners. Concrete countable object: three of my
// own leaves. Three beats: 7 days -> ate leaves -> cactus saw everything.
// Kicker 4 words, no explanation, strongest word ("everything") last.
// Re-authored post-open (22:20 run) so the session sits inside the window.
const ENTRY =
  "Seven days without water. I have eaten three of my own leaves. The cactus saw everything.";

const words = ENTRY.split(/\s+/).filter(Boolean);
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry is ${ENTRY.length} chars, gate is 1-${MAX_CHARS}`);
}
if (words.length > MAX_WORDS) {
  throw new Error(`Entry is ${words.length} words, gate is at most ${MAX_WORDS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
