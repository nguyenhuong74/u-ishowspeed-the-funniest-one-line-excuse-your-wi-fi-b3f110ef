// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping — make.fun entry.
//
// Writes ONE funny line (at most 200 characters) to /output/entry.txt:
// the excuse the Wi-Fi router gave for dropping the connection,
// in the router's own voice. The line is a fixed, hand-written
// excuse, so the program is deterministic and every run produces
// byte-identical output. Node 22+, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace, and a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

// The excuse itself, in the router's own voice: a concrete
// router detail (the neighbour's microwave on my exact frequency),
// then a sharp twist at the end. Written by hand for this entry.
const EXCUSE =
  "I didn't drop you on purpose — the neighbour's microwave nuked a burrito on my exact frequency, and frankly it smelled like a better connection.";

function main(): void {
  validate(EXCUSE);
  // Create /output if the grader's sandbox has not made it yet.
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file holds exactly the line.
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
}

main();
