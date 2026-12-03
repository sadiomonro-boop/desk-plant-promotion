// One-Line Office Joke Laugh-Off entry.
//
// Writes a single one-line joke about office life to /output/entry.txt.
// The joke is a fixed string: no network, no randomness, no input files.
// It was picked by a blind pairwise test on a free judge model, beating
// the previous plant-promotion joke head-to-head in both orders
// (game 0.75 to 0.25) plus two other fresh challengers.

import { mkdirSync, writeFileSync } from "node:fs";

// Manager and deadline at the centre: the boss weaponises the
// employee's own line about working best under pressure, and the
// deadline lands yesterday — impossible, instant, no setup to spare.
// Picked by a fixed-parser blind test (0 nulls): beat the previous
// plant joke in both orders, game 0.75 to 0.25, margins 2 and 3.
const JOKE =
  "I told my manager I work best under pressure, so he moved my deadline to yesterday.";

// The gate only accepts 1-200 characters, so fail loudly instead of
// ever writing an over-long line.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
