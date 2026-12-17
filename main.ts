// JSON Cleanup Sprint — entry program.
//
// This competition is judged on the TEXT the program writes, not on the
// program's own stdin/stdout behaviour: the grader runs `node main.ts` and
// the sealed gate scorer reads /output/entry.txt (1-1000 UTF-8 characters).
// So this program's job is to write the solver's source code to that file.
// The solver itself is a plain Node.js 22 program: it reads a JSON array of
// objects from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes the JSON array to stdout
// with every field preserved. Standard library only, no network, no logging.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const solver = `import { readFileSync } from 'node:fs';

// Read a JSON array of objects from stdin, keep the first record for each
// id, sort the survivors by ascending numeric id, print the array.
const records = JSON.parse(readFileSync(0, 'utf8'));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Numeric sort: ids are safe integers, so subtraction orders them exactly,
// negatives included; a string sort would put -2 after 10.
const kept = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(kept));
`;

// Fail fast instead of writing an entry the gate would refuse: the sealed
// scorer only accepts 1-1000 UTF-8 characters, not only whitespace.
if (solver.length < 1 || solver.length > 1000 || solver.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 characters, got ${solver.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), solver, 'utf8');
