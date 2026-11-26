// One Honest Line entry generator — make.fun
// "One Honest Line" (u-mfnakmal-one-honest-line-ef68037d)
//
// Writes one honest line to <output>/entry.txt. Output dir defaults to
// "/output" and can be overridden with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 140 characters, within the 1-200 gate. Escalation in three
// beats: a "one quick question" arrives with a 40-page PDF, two screenshots,
// and a voice note from the car ending "you know what I mean." Concrete
// detail (40-page PDF, voice note from the car).
const ENTRY =
  "Your \u2018one quick question\u2019 arrived with a 40-page PDF, two screenshots, and a voice note from your car that ends with \u2018you know what I mean.\u2019";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
