import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I waited all day for the charger while you watched a man unclog a drain for 40 minutes. I hope it was worth it. Goodbye.";

const OUTPUT_FILE = "entry.txt";
const MIN_WORDS = 1;
const MAX_WORDS = 200;

const words = line.trim().split(/\s+/);
if (words.length === 0 || line.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (words.length < MIN_WORDS || words.length > MAX_WORDS) {
  throw new Error(
    `entry line must be ${MIN_WORDS}-${MAX_WORDS} words, got ${words.length}`,
  );
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), line, "utf8");
