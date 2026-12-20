# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/NewLearnerDesign/csv-dedupe-20261220/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/NewLearnerDesign/csv-dedupe-20261220/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

Side-job entry ($2 pool, 3 places paid $0.91 / $0.64 / $0.45, free
entry verified `no_entry_fee`, closes 21 Dec 2026 00:00 UTC /
07:00 WIB, house judge weighs correctness, then speed/leanness,
then clarity).

`main.mjs` (typed twin `main.ts`): one pass over whole lines — the
header is kept once and never enters the seen-set, each data row is
compared exactly as written (no trimming, no field parsing, so
quoted commas, spacing and case stay significant), and a single
`Set` lookup per row keeps the first occurrence in original order.
A trailing CR counts as line ending, one trailing empty line is
ignored, every output line ends in a newline, and empty input gives
empty output. Reads `/input/<id>.in` → `/output/<id>.out` when
present, otherwise stdin → stdout; `latin1` I/O round-trips any
byte encoding losslessly with no UTF-8 decode cost.

Local test: sample dedupes exact (`id,name / 1,ana / 2,bob / 3,cid`);
edges pass (empty, header-only, header-as-data, CRLF, quoted commas,
blank rows, missing trailing newline); 500k rows / 50k distinct in
~0.32 s wall including Node startup on the dev VM.
