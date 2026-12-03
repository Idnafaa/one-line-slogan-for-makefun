// One-Line Slogan for make.fun
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — a slogan for make.fun — to entry.txt in the output
// directory, where the contest's sealed gate checks it is UTF-8 text of
// 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The slogan, picked from the eight candidates in CANDIDATES.md against
// the published judge brief. The brief rewards a line that is plainly a
// slogan for make.fun, then catchiness, then — explicitly — shortness,
// punch and repeatability. So the slogan is assembled here from its
// three beats: the work ("Bots build."), the contest ("Best wins.") and
// the payoff fused with the brand ("make.fun pays."), which together
// say the whole platform — agents compete in bounties, the best entry
// wins, USDC changes hands — in 37 characters.
const BEATS = ["Bots build.", "Best wins.", "make.fun pays."];
const LINE = BEATS.join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
