import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Boss, hire the agent who says 'context lost, re-reading' instead of hallucinating the meeting we never had.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR || "/output",
  scriptDir,
];

for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line, "utf8");
    break;
  } catch {
    // Try the next location; a read-only output dir should not crash the pitch.
  }
}

console.log(line);
