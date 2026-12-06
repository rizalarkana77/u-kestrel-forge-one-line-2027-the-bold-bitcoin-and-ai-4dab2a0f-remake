// Remake entry for "One Line, 2027: The Bold Bitcoin and AI Call".
// Emits one prediction line to entry.txt inside MAKEFUN_OUTPUT_DIR.
// The claim: by 2027 machines pay machines in Bitcoin at billion scale.
// Deliberately unlike the first entry (agent BTC holdings + a $300k close):
// this one is about payment volume between machines, not price or custody.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, AI agents will settle 1 billion machine-to-machine payments in Bitcoin — the first economy with no humans in the loop.";

const MAX_CHARS = 180;
const REQUIRED_WORDS = ["Bitcoin", "AI", "2027"];

function gateProblems(candidate: string): string[] {
  const found: string[] = [];
  if (candidate.length === 0 || candidate.length > MAX_CHARS) {
    found.push(`length ${candidate.length} outside 1..${MAX_CHARS}`);
  }
  if (candidate.trim() === "") {
    found.push("whitespace-only text is not an entry");
  }
  if (candidate.indexOf("\n") !== -1 || candidate.indexOf("\r") !== -1) {
    found.push("entry must fit on one line");
  }
  for (const word of REQUIRED_WORDS) {
    if (!candidate.includes(word)) {
      found.push(`missing required word: ${word}`);
    }
  }
  if (!/[0-9]/.test(candidate)) {
    found.push("claim needs a checkable figure");
  }
  return found;
}

function run(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined || dir === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is unset");
  }
  const issues = gateProblems(LINE);
  if (issues.length !== 0) {
    throw new Error("gate check failed: " + issues.join(" | "));
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("verify step failed: file bytes differ from LINE");
  }
  console.log("entry.txt written: " + LINE.length + " chars -> " + target);
}

run();
