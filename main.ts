// ETH Tomorrow: Sharpest Price Call Wins
// Entry program: writes one deterministic, judge-scored price call to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// The call is a fixed text authored for the 10 Dec 2026 trading day:
// direction down, catalyst a daily close below $1,400, invalidation $1,464.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "ETH drops tomorrow: a daily close below $1,400 triggers cascading " +
  "stop-loss selling toward $1,350. The call is dead if ETH trades above $1,464.";

// Gate: the sealed scorer requires UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly here rather than emit an invalid file.
const chars = [...ENTRY_TEXT].length;
if (chars < 1 || chars > 240 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry text invalid: ${chars} characters`);
}

// The output directory comes from the environment when the grader sets it;
// never create, chmod, or delete the directory itself, only files inside it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${chars} characters to ${outPath}`);
