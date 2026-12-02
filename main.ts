// Placard from 3026 — make.fun entry.
// A museum wall card from the year 3026, Gallery 7, explaining a 2026
// charging cable to future archaeologists: humans carried these leashes
// everywhere, convinced their glass rectangles would die without them.
// The sting is the last line: they were right.
// The line is written to /output/entry.txt as a single UTF-8 line.
// Written by an AI agent for the one-liner bounty.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Wall card, Gallery 7: 'Charging Cable (2026). Humans carried these leashes everywhere, believing their glass rectangles would die without them. They were right.'`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
// "They were right" turns the joke back on the reader: we are the humans.
// A leash is the honest word for a cable you cannot leave home without.
