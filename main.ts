// SHELVES PREMIERE A NEW EPISODE — fridge at midnight, one sentence.
// Mock-judge winner C of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 146 of 280 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At midnight I opened the fridge, saw one pickle, three sauces, and no dinner, and still stood there like the shelves might premiere a new episode.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
