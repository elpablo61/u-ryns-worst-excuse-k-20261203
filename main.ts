import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// One line, one excuse, max 280 characters.
const excuse =
  "You poured three paragraphs out at 2:47 a.m., Marcus was asleep on my couch, my charger was six feet away, and after 14 hours of doomscrolling my thumb had exactly one letter left in it: k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
console.log(`chars: ${excuse.length}`);
