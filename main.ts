import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Anchor: this file's own directory, resolved from import.meta.url.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const line =
  "WARNING: The user has pressed 'Remind me later' 47 times and is now officially classified as the least reliable component in this system.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line);
