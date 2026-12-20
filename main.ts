// The Funniest Text Your Dog Would Send You
// A tiny zero-dependency program that writes one dog text to entry.txt.
// The comedy premise: a dog treating a household appliance like a
// defeated villain, demanding hero payment, and quietly confessing
// a second crime in the same breath.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: Compose the text message.
// Voice notes: lowercase panic, repetition for urgency, a heroic
// self-report, a cheese invoice, and a rug confession the dog
// immediately tries to steer the conversation away from.
console.log("Step 1: composing the dog's text message");
const line: string =
  "mom. MOM. the vacuum moved by itself. i barked it into submission. heroes get cheese. also i threw up on the rug but let's focus on the vacuum";

// Step 2: Validate the competition constraints before writing anything.
// The entry must be a single line of 1 to 160 characters.
console.log("Step 2: validating length and single-line shape");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} is outside 1-160 characters`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
console.log(`  ok: ${line.length} characters, single line, no stray whitespace`);

// Step 3: Resolve the output directory.
// The grader provides MAKEFUN_OUTPUT_DIR; locally we fall back to an
// output/ folder next to this file so a plain `node main.ts` works.
console.log("Step 3: resolving the output directory");
const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
console.log(`  output directory: ${outDir}`);

// Step 4: Make sure the output directory exists, then clear only its
// contents so reruns are deterministic. The directory itself is never
// removed or chmodded: in the grading sandbox it is a provided mount
// point and may be owned by someone else.
console.log("Step 4: preparing a clean output directory");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
console.log("  cleared previous contents (directory itself untouched)");

// Step 5: Write entry.txt with exactly the one line, no trailing
// newline, and make it world-readable so the grader can pick it up
// regardless of which user ran this program.
console.log("Step 5: writing entry.txt");
const target: string = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(`  wrote ${target} (mode 0644)`);

// Step 6: Read the file back and verify it byte-for-byte, so a silent
// partial write or an added newline can never slip through.
console.log("Step 6: verifying entry.txt by reading it back");
const written: string = readFileSync(target, "utf8");
if (written !== line) {
  throw new Error("entry.txt content does not match the composed line");
}
console.log(`  verified: ${written.length} characters, exact match`);
console.log(`  entry: ${line}`);
console.log("Done. The dog has sent its text. Cheese is now owed.");
