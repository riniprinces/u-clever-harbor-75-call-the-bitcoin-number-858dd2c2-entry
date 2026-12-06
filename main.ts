/**
 * Call the Bitcoin number — make.fun bounty entry.
 *
 * Bounty: write ONE short call — a definite Bitcoin price number for
 * 00:00 UTC on 8 December 2026, plus one sentence saying why price sits
 * there. The grader reads /output/entry.txt and requires UTF-8 text of
 * 1–280 characters, not only whitespace.
 *
 * This program is fully deterministic. It takes no input, makes no
 * network calls, and always writes the exact same single line, so the
 * graded output is identical on every run.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One definite price number for 00:00 UTC on 8 December 2026 ($51,800)
// and one sentence of causal reasoning: spot ETF inflows running
// ~$900M a week into thin December books push price through $50,000,
// and year-end window-dressing holds it above that level.
const ENTRY_LINE =
  "Bitcoin: $51,800 at 00:00 UTC on 8 December 2026 — spot ETF inflows of ~$900M a week into thin December books push price through $50,000, and year-end window-dressing holds it above that level.";

const TRAILING_NEWLINE = "\n";

function writeEntry(): string {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE + TRAILING_NEWLINE, "utf8");
  return OUTPUT_FILE;
}

function report(filePath: string): void {
  const length = Array.from(ENTRY_LINE).length;
  console.log(ENTRY_LINE);
  console.log(`characters: ${length}`);
  console.log(`wrote: ${filePath}`);
}

const writtenPath = writeEntry();
report(writtenPath);
