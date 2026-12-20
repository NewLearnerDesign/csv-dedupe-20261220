// CSV dedupe entrypoint (typed twin of main.mjs).
// Reads every /input/<id>.in and writes /output/<id>.out; with no input
// files it reads stdin and writes stdout. The header line is printed
// once unchanged and never joins the seen-set, so a data row identical
// to the header is still kept once. Data rows are compared as whole
// lines exactly as written -- no trimming and no field parsing -- and
// only the first occurrence of each distinct row survives, in the
// original order. A single trailing empty line is ignored, a CR before
// a newline counts as line ending rather than row content, and every
// output line ends with a newline. Empty input yields empty output.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const CR = 13;

function dedupe(text: string): string {
  if (text.length === 0) return "";
  const rows: string[] = text.split("\n");
  if (rows[rows.length - 1] === "") rows.pop();
  const seen = new Set<string>();
  const kept: string[] = [];
  for (let i = 0; i < rows.length; i++) {
    let row: string = rows[i];
    if (row.charCodeAt(row.length - 1) === CR) row = row.slice(0, -1);
    if (i === 0) {
      kept.push(row);
      continue;
    }
    // One Set operation per row: the set grows only for a new row.
    const before: number = seen.size;
    seen.add(row);
    if (seen.size !== before) kept.push(row);
  }
  return kept.join("\n") + "\n";
}

let names: string[] = [];
try {
  names = readdirSync("/input").filter((f: string) => f.endsWith(".in"));
} catch {
  names = [];
}

if (names.length > 0) {
  mkdirSync("/output", { recursive: true });
  for (const name of names) {
    // latin1 maps bytes 1:1 to characters, so any input encoding
    // round-trips losslessly without UTF-8 decoding work.
    const text: string = readFileSync("/input/" + name, "latin1");
    writeFileSync("/output/" + name.slice(0, -3) + ".out", dedupe(text), "latin1");
  }
} else {
  process.stdout.write(dedupe(readFileSync(0, "latin1")));
}
