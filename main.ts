// One Line, 2027: The Bold Bitcoin and AI Call — make.fun remake entry
// Writes a single bold prediction to $MAKEFUN_OUTPUT_DIR/entry.txt and
// validates it against the published gate: UTF-8 text, 1-180 characters,
// not only whitespace, a single line. The remake stakes a different claim
// from the original entry: machine-to-machine Bitcoin settlement at scale
// (1 billion payments in 2027), not agent holdings or a price target.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, AI agents will settle 1 billion machine-to-machine payments in Bitcoin — the first economy with no humans in the loop.";

// Validate the entry against the published gate. Returns a list of
// problems; an empty list means the entry is valid.
function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 180) {
    problems.push(`entry is ${text.length} chars, must be 1-180`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must be a single line");
  }
  // Brief guard: the line must name Bitcoin, AI and 2027 together,
  // and stake a concrete, checkable claim (a number or threshold).
  for (const required of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(required)) {
      problems.push(`entry must name ${required}`);
    }
  }
  if (!/\d/.test(text)) {
    problems.push("entry must stake a concrete number or threshold");
  }
  return problems;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const problems = validateEntry(ENTRY);
  if (problems.length > 0) {
    throw new Error(`gate validation failed: ${problems.join("; ")}`);
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Written exactly as-is: no trailing newline, so the file holds
  // precisely the one prediction line.
  writeFileSync(outPath, ENTRY, "utf8");

  // Read back and verify byte-for-byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
}

main();
