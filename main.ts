// Funniest One-Line Excuse for Being Late — make.fun entry program.
//
// The entry line lives in entry.txt beside this file. This program reads
// it, checks it against the competition gate, and writes it out to
// entry.txt inside /output (or inside $MAKEFUN_OUTPUT_DIR when set).
// The text never changes between runs: no clock, no randomness, no
// network, so the grader's two runs produce byte-identical output.
// Runs on Node 22 using only the standard library.
//
// The gate — a bad line stops the program before anything is written:
//   - the trimmed text must not be empty
//   - it must fit in 200 characters
//   - it must be a single line, with no newline or carriage return in it
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 200;
const OUTPUT_NAME = "entry.txt";

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const root = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(root, "entry.txt"), "utf8").trim();

if (line.length === 0) {
  die("entry.txt is blank");
}
if (line.length > LIMIT) {
  die(`entry is ${line.length} characters, over the ${LIMIT} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  die("entry must be exactly one line");
}

const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destDir, { recursive: true });
const dest = join(destDir, OUTPUT_NAME);
writeFileSync(dest, line, "utf8");
chmodSync(dest, 0o644);
console.log(`wrote ${line.length} characters to ${dest}`);
