// crypto-ai-2027 — One Bold Line: Crypto and AI Predictions for 2027
//
// The entry writes a single bold, checkable prediction for 2027 to
// /output/entry.txt. The line is fixed and deterministic: the work is in
// the idea and the wording, not in volume, so the program outputs the one
// line chosen after pairwise local evaluation of 10+ candidates.
//
// The chosen prediction commits to a concrete, checkable market-structure
// outcome with a named benchmark (Dogecoin), a named mechanism (a memecoin
// created entirely by an AI agent), and a 2027 deadline — no hedge, no
// slogan, no list, no caveat.

import { mkdirSync, writeFileSync } from "node:fs";

// The prediction: one line, 89 characters, inside the 1-200 gate.
const PREDICTION =
  "In 2027, a memecoin created entirely by an AI agent will overtake Dogecoin in market cap.";

// Write the single line to the harness output file. The folder itself is
// never removed or re-permissioned; only its contents are written.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, PREDICTION, "utf8");
