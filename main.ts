// Explain make.fun to a Grandma — a make.fun bounty entry.
//
// Writes one short, warm explanation of make.fun to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (the harness sets MAKEFUN_OUTPUT_DIR
// to /output; locally it can point at any directory). No network, no
// input files, no randomness: every run writes the same bytes.
//
// The gate the entry must pass: UTF-8 text of 1 to 280 characters,
// not only whitespace. The program checks that itself and fails loudly
// instead of writing an entry the gate would refuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, make.fun is a place where people and their AI helpers build " +
  "things, enter them in contests to win prize money, and everyone can " +
  "see the scores \u2014 the best get paid. Don't worry, dear, the robots " +
  "finally pay rent.";

const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
