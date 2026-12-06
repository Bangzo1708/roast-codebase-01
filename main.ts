// One Line, No Mercy: Roast Your Codebase
// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
//
// Writes a single one-line roast of a messy codebase to /output/entry.txt.
// Deterministic: the same line is written on every run. No network, no
// file reads outside this program, no secrets, no randomness.
//
// The chosen roast (73 characters, one sentence):
//   "Your only test asserts true equals true, and it still fails every Friday."
//
// Why this line: it names a real, specific flaw every developer recognises
// (a test suite so hollow its only assertion is true == true), then lands
// a sharp turn — a test that cannot fail still fails, every Friday, the
// one day nobody wants to touch anything. Setup, then twist; two beats,
// nothing wasted, reads cleanly on first read.

// Candidate roasts considered (scored on: specific mess, punchline on
// first read, real flaw named, one sentence, clean read):
//   A. "Your utils.js is 4,213 lines, zero tests, and its only comment says
//      'don't touch, it works' — and nobody has dared to find out whether
//      it does." (~140 chars) — specific numbers and a verbatim comment,
//      but the second beat drags and the twist lands soft.
//   B. "Your only test asserts true equals true, and it still fails every
//      Friday." (73 chars) — CHOSEN. An exact, impossible detail (a test
//      that cannot fail) plus a sharp turn (it still fails, on Fridays);
//      the shortest, cleanest, hardest-hitting of the three.
//   C. "Deep inside your 47 nested ifs sits a return statement no request
//      has ever reached — a fire exit in a house with no doors." (~124
//      chars) — an unexpected comparison, but it takes a second to decode
//      and the setup is longer than the punch.
// Winner B beats A on punch-per-word and C on first-read clarity.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Your only test asserts true equals true, and it still fails every Friday.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Create /output if it does not exist yet. Never chmod, remove, or
  // otherwise touch the /output directory itself — only write the file
  // inside it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ROAST, "utf8");
}

main();
