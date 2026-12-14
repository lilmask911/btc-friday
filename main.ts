// Bitcoin Next Friday: One Number, One Reason
// One line: an exact BTC USD price for Friday Dec 18, 2026, plus the single
// sharpest reason behind it. Written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Bitcoin $48,650 on Friday Dec 18: ETFs' first weekly inflow in 7 weeks ($571M) meets 28,000 BTC leaving exchanges since Dec 5, squeezing shorts into expiry.";

// The gate accepts 1 to 160 characters of UTF-8 text; fail loudly if the
// line ever drifts outside that, rather than handing in an invalid entry.
if (line.length < 1 || line.length > 160) {
  console.error(`entry line is ${line.length} characters, outside 1..160`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
console.log(line);
