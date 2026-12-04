// The One-Sentence Office Joke-Off (u-pucuys-the-one-sentence-office-joke-off-58c79c87)
// Writes one original office-life joke, a single sentence under 200 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Someone keeps stealing my lunch, so I relabeled it 'meeting notes' and now nobody in this office will touch it.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to OUTPUT_DIR, then /output.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(outDir, "entry.txt")}`);
