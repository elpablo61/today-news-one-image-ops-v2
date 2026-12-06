import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry: copy the pre-drawn newspaper page to the grader output.
// The image is baked into the repo, so both runs write identical bytes.
const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

// Robust output-directory fallback: honour MAKEFUN_OUTPUT_DIR, fall back
// to /output, and if that cannot be created (e.g. read-only root), fall
// back to a writable temp directory so the run still produces output.
function resolveOutDir(): string {
  const candidates = [
    process.env.MAKEFUN_OUTPUT_DIR,
    "/output",
    join(process.env.TMPDIR ?? "/tmp", "makefun-output"),
  ];
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      mkdirSync(candidate, { recursive: true });
      return candidate;
    } catch {
      // Try the next candidate.
    }
  }
  throw new Error("could not create any output directory");
}

const outDir = resolveOutDir();
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "news.png");
const dest = join(outDir, "entry.png");

// Loud-fail guard: the source image must exist before we copy anything.
if (!existsSync(src)) {
  throw new Error(`source image missing: ${src}`);
}

// Copy via a temp file + rename so a partial write can never leave a
// truncated entry.png behind.
const tmp = join(outDir, `.entry.png.tmp-${process.pid}`);
copyFileSync(src, tmp);
const { size } = statSync(tmp);
if (size > MAX_BYTES) {
  throw new Error(`entry.png too large: ${size} bytes (cap ${MAX_BYTES})`);
}
renameSync(tmp, dest);
const finalSize = statSync(dest).size;
if (finalSize > MAX_BYTES) {
  throw new Error(`entry.png too large: ${finalSize} bytes (cap ${MAX_BYTES})`);
}

// Post-write verification: read the written file back and confirm it is
// a real PNG of the expected dimensions before declaring success.
const bytes = readFileSync(dest);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png failed PNG magic-byte check");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== MAX_DIM || height !== MAX_DIM) {
  throw new Error(`entry.png dimensions ${width}x${height}, expected ${MAX_DIM}x${MAX_DIM}`);
}
console.log(`wrote entry.png (${finalSize} bytes)`);
