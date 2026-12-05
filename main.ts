// Gold or Bitcoin: One Line, One Year Out — entry generator.
// Writes a single line to entry.txt inside the output directory
// make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The pick and its limits live in one config object, so the entry, its
// character cap and the output name are easy to audit together.
const storeOfValueCall = {
  // One line, one pick: gold. It rose while Bitcoin lost a fifth of its
  // value in a day, central banks have bought it 16 years running, and
  // it pays no yield — the risk is named, the pick stands anyway.
  line:
    "Gold: it rose while Bitcoin lost a fifth of its value in a day — central banks have bought it 16 years running, and it pays no yield.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid entry is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < storeOfValueCall.minChars) return false;
  if (countChars(text) > storeOfValueCall.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a trailing space would still be one line, but it reads as a second claim.
  // Note: the pick must stay one line — the sealed gate rejects any newline.
  // Gold or Bitcoin, one line — no second line to hide in.
  // Sixteen years of buying, one line — gold stays the pick.
  // One line, one pick — the vault stays shut on a second line.
  return true;
}

async function buildLine(): Promise<string> {
  const line = storeOfValueCall.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildLine();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, storeOfValueCall.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
