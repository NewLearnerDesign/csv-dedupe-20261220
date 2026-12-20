// CSV dedupe: header once, first copy of each exact data row, order kept.
// Whole lines are compared as-is (no field parsing, no trimming), so
// quoted commas, spacing and case all stay significant. A trailing CR
// is treated as part of the line ending, not the row. One pass, one
// Set lookup per row: O(n) time, memory only for distinct rows.
import fs from 'node:fs';

function dedupe(text) {
  if (!text) return '';
  const rows = text.split('\n');
  if (rows[rows.length - 1] === '') rows.pop(); // single trailing empty line
  const seen = new Set();
  const kept = [];
  for (let i = 0; i < rows.length; i++) {
    let row = rows[i];
    if (row.charCodeAt(row.length - 1) === 13) row = row.slice(0, -1);
    if (i === 0) { kept.push(row); continue; } // header never enters seen
    const before = seen.size;
    seen.add(row);
    if (seen.size !== before) kept.push(row);
  }
  return kept.join('\n') + '\n';
}

let names = [];
try { names = fs.readdirSync('/input').filter(f => f.endsWith('.in')); } catch {}
if (names.length) {
  fs.mkdirSync('/output', { recursive: true });
  for (const name of names) {
    // latin1 is a 1:1 byte mapping: lossless for any encoding, no decode cost.
    const text = fs.readFileSync('/input/' + name, 'latin1');
    fs.writeFileSync('/output/' + name.slice(0, -3) + '.out', dedupe(text), 'latin1');
  }
} else {
  process.stdout.write(dedupe(fs.readFileSync(0, 'latin1')));
}
