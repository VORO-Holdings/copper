/** Node.js 18+ only. Pass a path to the native program for full round-trip tests. */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { readCashflowV2, SCHEMA } from "./cashflow-v2.mjs";

if (process.argv.length > 3) throw Error("Usage: node verify-cashflow.mjs [native-binary]");
const exe = process.argv[2] ? resolve(process.argv[2]) : null;
const B = 1n << 53n, MAX = (1n << 63n) - 1n;
const points = [0n, 1n, 35500n, 120000n, B-1n, B, B+1n, B+2n, B+3n, MAX-1n, MAX];
const records = [[], []];
const stats = {
  node: process.version, platform: process.platform, arch: process.arch,
  mode: exe ? "native + reader" : "reader only, generated inputs",
  validPairs: 0, malformedRecordsRejected: 0, nativeValidCalls: 0, nativeInvalidCalls: 0
};
assert.equal(SCHEMA, "voro.cashflow.v2");

function invoke(args, expected) {
  const p = spawnSync(exe, args, { encoding: "utf8", timeout: 10000 });
  if (p.error) throw p.error;
  assert.equal(p.status, expected, JSON.stringify(args) + ": " + p.stderr);
  if (expected === 0) {
    assert.equal(p.stderr, "");
    stats.nativeValidCalls++;
  } else {
    assert.equal(p.stdout, "");
    assert.ok(p.stderr.trim());
    stats.nativeInvalidCalls++;
  }
  return p.stdout;
}

for (const g of points) for (const e of points) {
  const n = g - e;
  const v1 = '{"gross_cents":'+g+',"expense_cents":'+e+',"net_cents":'+n+'}\n';
  const expected = {schema: SCHEMA, gross_cents: g, expense_cents: e, net_cents: n};
  const v2 = JSON.stringify(expected, (_, v) => typeof v === "bigint" ? String(v) : v) + "\n";
  const legacy = exe ? invoke([String(g), String(e)], 0) : v1;
  const raw = exe ? invoke(["--v2", String(g), String(e)], 0) : v2;
  assert.equal(legacy, v1);
  assert.equal(raw, v2);
  assert.deepEqual(readCashflowV2(raw), expected);
  // Simulate a JSON intermediary. Reordering and whitespace must preserve every cent.
  const {schema, gross_cents, expense_cents, net_cents} = JSON.parse(raw);
  const reordered = JSON.stringify({net_cents, schema, expense_cents, gross_cents}, null, 2);
  assert.deepEqual(readCashflowV2(reordered), expected);
  records[0].push(legacy);
  records[1].push(raw);
  stats.validPairs++;
}

const base = {schema: SCHEMA, gross_cents: "1", expense_cents: "2", net_cents: "-1"};
const mutate = obj => JSON.stringify({...base, ...obj});
const malformed = [
  "", null, base, "null", "[]", "{", JSON.stringify(base) + "{}",
  '{"gross_cents":1,"expense_cents":2,"net_cents":-1}',
  mutate({schema: "voro.cashflow.v1"}), mutate({schema: undefined}), mutate({other: "0"}),
  mutate({gross_cents: undefined}), mutate({gross_cents: 1}), mutate({net_cents: "-0"}),
  mutate({gross_cents: null}), mutate({expense_cents: false}), mutate({expense_cents: "-1"}),
  mutate({net_cents: "0"}), mutate({gross_cents: "-1", net_cents: "-3"}),
  mutate({gross_cents: String(MAX + 1n), net_cents: String(MAX - 1n)}),
  mutate({expense_cents: String(MAX + 1n), net_cents: String(-MAX)}),
  mutate({net_cents: "-9223372036854775808"}),
  JSON.stringify(base).replace('"1"', '"\\u0031"'),
  '{"schema":"bad",' + JSON.stringify(base).slice(1),
  '{"gross_cents":"5",' + JSON.stringify(base).slice(1),
  " ".repeat(513) + JSON.stringify(base),
  ...["01", "+1", "1.0", "1e0", " 1", "1 ", "0x1", "", "１", "1\n"].map(gross_cents => mutate({gross_cents}))
];
for (const bad of malformed) {
  assert.throws(() => readCashflowV2(bad));
  stats.malformedRecordsRejected++;
}

if (exe) {
  const limit = String(MAX + 1n);
  const invalid = [[], ["1"], ["1","2","3"], ["-1","0"], ["0","-1"], ["1.0","1"], ["1","2.0"],
    [limit,"0"], ["0",limit], ["18446744073709551615","0"],
    ["18446744073709551616","0"], ["0","18446744073709551616"]];
  for (const args of invalid) {
    invoke(args, 2);
    invoke(["--v2", ...args], 2);
  }
  for (const args of [["--v3","1","2"], ["--v2","--v2","1","2"], ["1","2","--v2"], ["1","--v2"]]) {
    invoke(args, 2);
  }
}
const digest = rows => createHash("sha256").update(rows.join("")).digest("hex");
stats.v1SHA256 = digest(records[0]);
stats.v2SHA256 = digest(records[1]);
assert.equal(stats.v1SHA256, "11d180672349a4831941722392819725d13fee3a4972b4dba564d6c52155697f");
assert.equal(stats.v2SHA256, "c1455a0a42180be12709e292fe49b7aa57ae3a077c4cbcc4ce600c68f3d2afa7");

// Study row 72. The ordinary reader recalculates zero while the original net is one.
const numeric = JSON.parse(records[0][71]);
assert.equal(numeric.net_cents, 1);
assert.equal(numeric.gross_cents - numeric.expense_cents, 0);
const precise = readCashflowV2(records[1][71]);
assert.equal(precise.gross_cents - precise.expense_cents, 1n);
assert.equal(precise.net_cents, 1n);
console.log(JSON.stringify(stats, null, 2));
