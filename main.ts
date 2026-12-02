// Entry for "Adulthood, Reviewed in One Sentence" (make.fun).
// The review: "Five stars for freedom, one for paperwork: adulthood is
// paying rent for a house you never have time to enjoy." One sentence,
// 20 words (gate: at most 25 words, 1-160 characters). It is written in
// the voice of a product review — a split star rating up front — and the
// observation is painfully honest and true for almost everyone: grown-up
// life trades freedom for paperwork, and the biggest bill, rent, buys a
// home you are too busy working to live in. The concrete details (the
// stars, the paperwork, the rent, the house) keep it specific instead
// of a vague complaint, and the second half reverses the first: the
// freedom you rated five stars is exactly what the rent takes away.
// A five-star product you never get to use is the review in one line.
// Cold, deadpan delivery, no explanation of the joke. Deterministic,
// Node 22 standard library only, no network. It writes the sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints
// it. The text is fixed: the program takes no input and no arguments,
// so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Five stars for freedom, one for paperwork: adulthood is paying rent for a house you never have time to enjoy.";

function main(): void {
  const chars = [...ENTRY].length;
  const words = ENTRY.split(/\s+/).filter(Boolean).length;
  if (
    chars < 1 ||
    chars > 160 ||
    words < 1 ||
    words > 25 ||
    ENTRY.trim().length === 0 ||
    ENTRY.includes("\n")
  ) {
    throw new Error(
      `entry is ${chars} characters / ${words} words, outside the 1-160 char, 1-25 word, single-line gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars, ${words} words)`);
}

main();
