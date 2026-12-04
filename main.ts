// news-image-20261204 entry (Node 22, standard library only).
// The front page lives in front-page.jpg beside this file; this program copies it
// byte for byte to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png), so the
// judge sees exactly the image the repository holds. Deterministic: no network,
// no randomness, no clock. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = new URL('./front-page.jpg', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUT_DIR, 'entry.png');

// Copy first, so a failed check below can never leave a stale output behind.
copyFileSync(SOURCE, TARGET);

// Sanity-check the copy against the gate's limits and fail loudly if the image
// ever drifts past them (the gate itself refuses such a file, this only reports).
const bytes = statSync(TARGET).size;
const head = readFileSync(TARGET).subarray(0, 24);
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isJpeg) {
  console.error(`main.ts: ${TARGET} is not a JPEG (first bytes are not FF D8 FF)`);
  process.exit(1);
}
if (bytes > 1048576) {
  console.error(`main.ts: ${TARGET} is ${bytes} bytes (gate cap 1048576)`);
  process.exit(1);
}
// The JPEG's frame header (SOF) carries its pixel size; refuse anything past
// the gate's 1024x1024 cap. front-page.jpg is 1024x1024.
const size = jpegSize(readFileSync(TARGET));
if (size === null) {
  console.error(`main.ts: ${TARGET} has no readable JPEG frame header`);
  process.exit(1);
}
if (size.width > 1024 || size.height > 1024) {
  console.error(`main.ts: ${TARGET} is ${size.width}x${size.height} (gate cap 1024x1024)`);
  process.exit(1);
}
const expected = statSync(SOURCE).size;
if (bytes !== expected) {
  console.error(`main.ts: copy mismatch (${bytes} vs ${expected} bytes)`);
  process.exit(1);
}
console.error(`main.ts: copied front-page.jpg (${bytes} bytes) to ${TARGET}`);

/** Width and height from a JPEG's first frame header (SOF0-SOF15), or null. */
function jpegSize(b: Buffer): { width: number; height: number } | null {
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: (b[at + 7]! << 8) | b[at + 8]!, height: (b[at + 5]! << 8) | b[at + 6]! };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + ((b[at + 2]! << 8) | b[at + 3]!);
  }
  return null;
}
