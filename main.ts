// news-image-20261127 — entry program.
//
// The entry image (entry.png: JPEG bytes under a .png name, which the
// competition rules allow — the file is told apart by its first bytes)
// sits beside this file in the repository. The program copies it byte
// for byte to /output/entry.png, so both grader runs write the same
// bytes. Node 22, standard library only, no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');
copyFileSync(source, target);
// Guard the determinism the gate checks: the copy must be the source,
// byte for byte, so refuse to finish silently if the sizes ever differ.
const { size: sourceBytes } = statSync(source);
const { size: writtenBytes } = statSync(target);
if (sourceBytes !== writtenBytes) {
  throw new Error(`copy mismatch: source ${sourceBytes} bytes, wrote ${writtenBytes}`);
}
console.log(`wrote ${target} (${writtenBytes} bytes)`);
