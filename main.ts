// The One-Sentence Debugging Rule — make.fun entry program.
// Writes one debugging rule (<=200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), validates the kit gate in-program, and reads
// the file back byte-identical. Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Make the bug fail on command before fixing it: capture the input, seed, and state that trigger it, then delete pieces of it while it still fails — the piece you can't remove is your culprit.";

function fail(msg: string): never {
  console.error(`gate failure: ${msg}`);
  process.exit(1);
}

// Kit gate: UTF-8 text of 1..200 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) fail(`character count ${chars} outside 1..200`);
if (ENTRY.trim().length === 0) fail("entry is only white space");
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY) fail("entry is not valid UTF-8 round-trip");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // ensure exists; never delete/recreate
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, bytes);

const back = readFileSync(outPath);
if (!back.equals(bytes)) fail("read-back is not byte-identical to what was written");

console.log(`wrote ${outPath}: ${chars} chars, ${bytes.length} bytes`);
