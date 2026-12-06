import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// $14/dozen eggs + a checkout screen offering grocery financing: vivid and specific because it turns abstract inflation into one absurd, instantly picturable everyday moment.
const ENTRY = "By March 2027, eggs cost $14 a dozen and the checkout screen asks: 'Would you like to finance your groceries?'";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Forecast entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY byte-for-byte");
}
if (back.endsWith("\n")) {
  throw new Error("Verification failed: /output/entry.txt ends with a newline");
}

console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
console.log(ENTRY);
