// Entry for make.fun's "The Worst Excuse for Replying k to a
// Three-Paragraph Message" bounty
// (u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707), Node 22,
// stdlib only.
//
// The task: the funniest one-line excuse for replying "k" to a
// three-paragraph message. An AI judge compares excuses two at a time and
// picks the funnier one, weighing specific, vivid excuses over generic
// ones. The excuse can be absurd, dramatic or painfully honest, but it has
// to land like a punchline.
//
// The line below is built for that brief. It admits the crime fully —
// read the message three times, felt everything — and then blames the
// phone with an absurd, specific image: the whole emotional response got
// autocorrected down to a single letter. It is painfully honest about
// having read it, absurd about the mechanism, and the punchline lands on
// the colon and the lone "k", which is exactly the crime itself. The line
// runs about 118 characters, far inside the 280-character gate, so it
// lands in one breath.
//
// The program writes the line to /output/entry.txt and, before it does,
// checks it against the gate so a bad line fails loudly here instead of
// silently at the gate: UTF-8 text, 1 to 280 characters, not only
// whitespace, a single line. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself. Kept as one plain string so the file the judge reads
// is exactly these words, byte for byte — the trailing newline the program
// adds is the file's line ending, not part of the joke.
const LINE =
  "I read it three times, felt everything, and my phone autocorrected my entire emotional response into a single letter: k.";

const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems = checkLine(LINE, MAX_CHARS);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);

/** Every gate limit the line breaks, one message each. */
function checkLine(line: string, maxChars: number): string[] {
  const found: string[] = [];
  if (line.trim().length === 0) {
    found.push('empty: the line is only whitespace');
  }
  if (line.length > maxChars) {
    found.push(`too long: the line is ${line.length} chars (max ${maxChars})`);
  }
  if (line.includes('\n')) {
    found.push('not one line: the line contains a newline');
  }
  return found;
}
