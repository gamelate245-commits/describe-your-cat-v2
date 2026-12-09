// Describe Your Cat in One Line — make.fun program/v1 entry (Node 22, standard library only).
// Writes one line describing a cat to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line, built from its three beats so each clause stays editable on its own.
const BEATS = [
  'Four kilos of pure opinion who treats my laptop as a heated throne',
  'my deadlines as suggestions',
  'and my 3 a.m. sleep as a personal insult.',
];
const LINE = `${BEATS[0]}, ${BEATS[1]}, ${BEATS[2]}`;

// The gate requires exactly one line of 1-200 characters: fail loudly instead
// of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes('\n') || LINE !== LINE.trim()) {
  throw new Error('entry line must be a single line with no surrounding whitespace');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
