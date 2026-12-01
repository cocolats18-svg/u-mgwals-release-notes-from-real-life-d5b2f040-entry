// Release Notes From Real Life — draft
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v2.1.0: Patched snooze loop (BUG-0941) — 'five more minutes' no longer compiles to 47 minutes; user now wakes up angry, but on time.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside 1-160 chars`);
}

const outDir = join(process.env.MAKEFUN_OUTPUT_DIR ?? ".", "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
