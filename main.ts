import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One joke about office life, in two beats: a true observation, then a
// surprising turn in the last few words.
const SETUP =
  "The office printer only jams on urgent documents";
const PUNCH =
  "that's how I learned it can read, and that it hates me personally.";

// Join the beats with an em dash so the line reads aloud in one breath.
function buildLine(setup: string, punch: string): string {
  return `${setup} — ${punch}`;
}

const line = buildLine(SETUP, PUNCH);

if (line.length < 1 || line.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${line.length}`,
  );
}
if (!line.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);
