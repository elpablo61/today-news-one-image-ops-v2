import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry: copy the pre-drawn newspaper page to the grader output.
// The image is baked into the repo, so both runs write identical bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "news.png");
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
const { size } = statSync(dest);
if (size > 1_048_576) throw new Error(`entry.png too large: ${size} bytes`);
console.log(`wrote entry.png (${size} bytes)`);
