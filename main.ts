// The Funniest Text Your Dog Would Send You — writes one dog text (<=160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "hi it's me, your dog. you said '5 minutes' 3 hours ago. i've written a will. the cat gets nothing. bring snacks or i tell everyone you sing to me.";

// Count Unicode code points, matching the gate's character limit.
const charCount = [...text].length;
if (charCount < 1 || charCount > 160 || text.trim().length === 0) {
  throw new Error(`entry must be 1 to 160 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
