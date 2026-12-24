import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const LINE =
  "3 PM. My job description says holds coffee. Since 9:40 I've held one paperclip and a grudge. Refill me or update my title to Paperclip Dish.";

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAKS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(text: string): string {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  const codePoints = Array.from(text, (ch) => ch.codePointAt(0) ?? 0);
  const breakAt = codePoints.findIndex((cp) => LINE_BREAKS.has(cp));
  if (breakAt !== -1) {
    const hex = codePoints[breakAt].toString(16).toUpperCase().padStart(4, "0");
    throw new Error(`entry contains a line break (U+${hex}) at position ${breakAt}`);
  }
  if (codePoints.length > LIMIT) {
    throw new Error(`entry is ${codePoints.length} characters; the limit is ${LIMIT}`);
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
