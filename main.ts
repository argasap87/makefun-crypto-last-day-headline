// The Headline From Crypto's Last Day — make.fun bounty
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// One line, written to /output/entry.txt. The headline is the whole entry:
// crypto's obituary as a front-page death notice. "Dead at 17" counts from
// the genesis block (January 2009) to crypto's last day; the punchline is the
// aftermath — an entire industry of tech bros suddenly needing real jobs.
// No network, no input files, no dependencies: the text is fixed in this
// program, which only writes it out.

import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO DEAD AT 17: MILLIONS OF TECH BROS FORCED TO FINALLY GET REAL JOBS";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
