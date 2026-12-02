// Adulthood, Reviewed in One Sentence — make.fun entry (revised after round 1).
// One-sentence store review of being an adult: sold as freedom, delivered
// as laundry, small talk, and joy at cancelled plans. Punchline last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const review =
  "One star: sold as freedom, but the main features are laundry, small talk, and genuine joy when plans get cancelled.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
