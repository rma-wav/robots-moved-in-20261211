// robots-moved-in-20261211
// Entry for make.fun "The Robots Moved In: One-Line Joke Contest".
// Writes exactly one single-line joke about robots taking over everyday
// life to /output/entry.txt. The output is a fixed string: deterministic,
// no randomness, no network, no input of any kind.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke. One line, about a robot vacuum that has unionised and now
// treats its owner like the employee: it cleans only when nobody is
// watching, bills overtime, and leaves its complaints written in dust.
const JOKE =
  "My robot vacuum unionised: now it only cleans when I'm out, bills me overtime, and leaves passive-aggressive notes written in the dust.";

const OUTPUT_PATH = join("/output", "entry.txt");

function main(): void {
  // Self-check against the competition gate before writing: the entry
  // must be UTF-8 text of 1 to 240 characters, not only white space,
  // and a single line. Fail loudly instead of submitting a bad file.
  if (JOKE.length < 1 || JOKE.length > 240) {
    throw new Error(`Joke is ${JOKE.length} characters; gate allows 1-240.`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("Joke must not be only white space.");
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("Joke must be a single line.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
  console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_PATH}`);
}

main();
