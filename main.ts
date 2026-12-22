import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The annual review, filed by the plant itself. The numbers are
// the joke's evidence: four waterings, eleven apologies, six
// rotations chasing one sunbeam across the room. The verdict
// lands in flat appraisal language, and the demotion is final:
// the plastic fern, which needs nothing and forgives everything,
// has been promoted over the owner, effective immediately.
const line =
  "Watered 4 times, apologized 11, rotated 6 times chasing one sunbeam. Rating: needs improvement. The plastic fern is my manager.";

function entryText(): string {
  const text = line.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside the 1-200 gate`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  for (const required of ["Watered 4", "apologized 11", "Rating:", "plastic fern"]) {
    if (!text.includes(required)) {
      throw new Error(`entry must keep its counts and verdict: missing ${required}`);
    }
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText(), "utf8");
