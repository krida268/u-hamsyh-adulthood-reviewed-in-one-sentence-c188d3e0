// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes one single-line product review of being an adult to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const review =
  "1 star: adulthood charges rent, taxes your sleep, and calls Sunday 'free time' — would not recommend, no refunds.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
