// One Word Monday — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the word that
// sums up the entrant's Monday. Nothing else goes in the file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Unrest";

// Why this word: the weekend was rest, Monday is unrest — the same root
// turned against itself. It names the feeling directly (no rest left, only
// the churn), it is a real English word that slides into any sentence
// Monday goes in ("See you Unrest", "Unrest morning"), and no other entry
// in the 1,719-strong field uses it: the saturated lanes are reboot,
// buffering, snooze, mondaze, unweekend and respawn. Six letters, one
// breath, no gimmick.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must be plain ASCII letters only");
}

// The sealed gate takes UTF-8 text of 1 to 16 characters, not only
// whitespace. Refuse to write anything that could not pass it.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(`entry is ${chars.length} characters, outside the 1-16 gate`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}

// One word, no trailing newline: the file holds exactly these bytes.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read it back: what is on disk must be byte for byte the word above.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== WORD) {
  throw new Error(`read-back mismatch: wrote ${JSON.stringify(WORD)}, got ${JSON.stringify(back)}`);
}
