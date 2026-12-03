// One-Line Office Joke Laugh-Off entry.
//
// Writes a single one-line joke about office life to /output/entry.txt.
// The joke is a fixed string: no network, no randomness, no input files.
// It was picked by a blind pairwise test on a free judge model, beating
// nine other fresh candidates over three Swiss rounds.

import { mkdirSync, writeFileSync } from "node:fs";

// Cubicle at the centre, deadline as the punchline's engine, promotion
// as the fresh twist: the only colleague who never misses a deadline
// and never asks for a raise is the desk plant.
const JOKE =
  "My desk plant got promoted before I did \u2014 it never missed a deadline, and it never asked for a raise.";

// The gate only accepts 1-200 characters, so fail loudly instead of
// ever writing an over-long line.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
