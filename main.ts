import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of a phone battery at 1%.
// A dying battery, speaking to its owner Budi: it knows where the
// charger is, it knows the alarm is set, and it is clocking out anyway.
const LINE =
  "One percent, Budi. Your charger is on the kitchen table, " +
  "your alarm is set for 5 a.m., and I am clocking out anyway. Good luck.";

// The entry must be a single line of 1-200 characters.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!line.startsWith("One percent")) {
    throw new Error("entry must open as the battery speaking at one percent");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Write exactly the line, with no trailing newline, so every run
// produces byte-identical output.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
