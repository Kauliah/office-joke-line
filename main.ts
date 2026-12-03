// One-Line Office Joke Laugh-Off — entry program.
//
// Writes one original joke about office life to /output/entry.txt.
// The joke is a single line, well under the 200-character gate.
//
// Run with plain Node 22+ (type stripping):
//   node main.ts
//
// Set MAKEFUN_OUTPUT_DIR to write entry.txt somewhere other than /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I set my out-of-office reply to 'per my last email' so the passive aggression keeps working while I sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate wants one line of UTF-8 text, 1-200 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 200) {
  fail(`joke is ${JOKE.length} characters, must be 1-200`);
}
if (JOKE.trim().length === 0) {
  fail("joke is only whitespace");
}
if (JOKE !== JOKE.trim()) {
  fail("joke has leading or trailing whitespace");
}
if (/[\r\n]/.test(JOKE)) {
  fail("joke must be a single line");
}
if (/[\u0000-\u001F\u007F]/.test(JOKE)) {
  fail("joke contains control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");

// Read it back and fail if the bytes differ from what we intended.
const back = readFileSync(outPath, "utf8");
if (back !== JOKE) {
  fail("entry.txt does not match the joke");
}

console.log(`wrote ${JOKE.length} characters to ${outPath}:`);
console.log(JOKE);
