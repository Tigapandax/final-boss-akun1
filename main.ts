import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Final Boss: an original name for a video game's final
// boss, one to three words and nothing else, at most 60 characters.
// Written to /output/entry.txt for the sealed gate scorer; stdout
// alone scores Valid 0, so the file write below is the entry.
const MAX_CHARS = 60;
const MAX_WORDS = 3;

// No dragons, no dark lords, no borrowed fantasy syllables. The
// boss is the one thing every player already fears in real life:
// the debt that has been waiting at the end of the game all along.
// Read aloud it lands like a title card — three words, each one
// heavier than the last — and it hints at scale (everything you
// owe, all of it, due now) without explaining itself.
const TEXT = "The Unpaid Debt";

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

const charCount = [...TEXT].length;
const wordCount = TEXT.split(/\s+/).filter(Boolean).length;

if (charCount < 1) fail("entry is empty");
if (charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (wordCount > MAX_WORDS) {
  fail(`entry is ${wordCount} words, over the ${MAX_WORDS} limit`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  fail("entry must be a single line with no newline characters");
}
if (TEXT.trim().length === 0) fail("entry is only whitespace");
if (TEXT.startsWith(" ") || TEXT.endsWith(" ")) {
  fail("entry must not start or end with a space");
}
// A name and nothing else: no sentence punctuation, no digits, and
// every word capitalised the way a boss title card would print it.
if (/[.!?,;:]/.test(TEXT)) fail("a boss name carries no sentence punctuation");
if (!/^[A-Za-z ]+$/.test(TEXT)) fail("a boss name is letters and spaces only");
for (const word of TEXT.split(" ")) {
  if (!/^[A-Z][a-z]+$/.test(word)) fail(`word "${word}" is not title case`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(TEXT);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, ${wordCount}/${MAX_WORDS} words, written to ${join(outDir, "entry.txt")}`,
);
