// Funniest CAPTCHA One-Liner — the single line a CAPTCHA challenge says to
// the human trying to prove they are not a robot. The machine opens with its
// classic instruction, catches the human clicking two wrong things in a row,
// then files the failure away under a smug little label: polite on the
// surface, suspicious underneath, quietly enjoying its tiny bit of power.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Select all the bicycles. You clicked a motorcycle, then a fire hydrant — I've filed both under \"adorably human.\"";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// one line, not only white space. Refuse loudly if the line ever drifts.
if (line.length < 1 || line.length > 200 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt: ${line}`);
