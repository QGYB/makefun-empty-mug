import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAKS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

const line =
  "The coffee grounds in me say a tall, dark stranger enters my life at 3:10. It's 3:09. Please go pour him.";

function check(text: string): string {
  const points = Array.from(text, (ch) => ch.codePointAt(0) ?? 0);
  if (points.length === 0) {
    throw new Error("entry line is empty");
  }
  if (points.some((p) => LINE_BREAKS.has(p))) {
    throw new Error("entry line contains a line break");
  }
  if (points.length > LIMIT) {
    throw new Error(`entry line is ${points.length} code points, limit is ${LIMIT}`);
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), check(line), { encoding: "utf8" });
