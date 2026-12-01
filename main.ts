// Pets Complain: One Line, One Laugh
// A cat files its grievance: one line, in the cat's own voice, no setup.
// The program writes that line to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// My own one-liner, written for this bounty:
// the cat's all-night hunt is treated as rubbish, while the human's
// own hunt — circling the block for a parking space — is serious business.
// The em dash marks the turn: binned moth, then the human's own hunt.
const LINE =
  "I hunted a moth all night and he binned it — then he circled the block for an hour hunting a parking space.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The gate only accepts 1 to 140 characters: refuse to write a line
// that could never be judged, instead of silently shipping it.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-140 gate`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
