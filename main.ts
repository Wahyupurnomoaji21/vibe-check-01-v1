// vibe-check-01-v1 — Vibe Check (make.fun)
// The whole program exists to deliver one sentence naming the vibe of
// its own codebase: this repo. One file, one line, no padding.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line: 126 characters, one sentence. It names the vibe
// ("ceremonial minimalism") and the only things this codebase owns:
// one main.ts, a drand beacon, three live badges, and a README that
// does all the heavy lifting while the code says a single sentence.
const LINE =
  "Ceremonial minimalism: one sentence, one main.ts, a drand beacon, three live badges, and a README doing all the heavy lifting.";

// The bounty allows 1-199 characters and exactly one sentence, so the
// program refuses to ship a line that breaks its own brief: the guard
// below is the repo checking its homework before the judge does.
function assertEntryLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
  }
  // A sentence ends at ". ", "! " or "? " (or the final terminator);
  // the dot inside "main.ts" is not a sentence break, so it must not
  // be counted as one.
  const breaks = (line.match(/[.!?](\s|$)/g) ?? []).length;
  if (breaks !== 1) {
    throw new Error(`entry line must be one sentence, got ${breaks} breaks`);
  }
}

assertEntryLine(LINE);

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
