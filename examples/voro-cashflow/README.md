# VORO Cashflow

This native Copper example subtracts expenses from gross in whole cents. Both inputs must be nonnegative integers at most 9,223,372,036,854,775,807. Net can be negative. The program has no account access and cannot make a financial commitment.

[Read the Copper study](https://voro.capital/research/copper) or [replay pair 72 in the browser](https://voro.capital/research/copper/labs?lab=probe).

## Build and run

The v2 flag belongs to this example. Build this directory from source to use it. The original Cashflow sample in the 0.1.1 download accepts only numeric output. The format change requires no compiler or standard library changes.

Run these commands in the example directory with the Copper SDK and its matching standard library.

```sh
copper check
copper test
copper lint
copper build -o voro-cashflow
./voro-cashflow 120000 35500
./voro-cashflow --v2 9007199254740993 9007199254740992
```

The two-argument command keeps the original numeric JSON response.

```json
{"gross_cents":120000,"expense_cents":35500,"net_cents":84500}
```

The optional leading `--v2` selects exact decimal strings and a schema identifier. This example preserves a one-cent difference that ordinary JavaScript number parsing can erase.

```json
{"schema":"voro.cashflow.v2","gross_cents":"9007199254740993","expense_cents":"9007199254740992","net_cents":"1"}
```

Both modes emit one compact JSON object and an LF on success. Invalid arguments produce a diagnostic on standard error, no record and exit code 2. Check the exit status before reading a result.

## JavaScript client

Import [cashflow-v2.mjs](./cashflow-v2.mjs) and pass the original UTF-8 response decoded as text. The module has no dependencies. It requires BigInt and Object.hasOwn. Use Node.js 18 or later for the test harness.

```js
import { readCashflowV2 } from "./cashflow-v2.mjs";

const result = readCashflowV2(
  '{"schema":"voro.cashflow.v2","gross_cents":"9007199254740993","expense_cents":"9007199254740992","net_cents":"1"}'
);
console.log(result.net_cents === 1n); // true
```

The reader accepts a single flat record with exactly the four keys above. It allows whitespace and any field order. This native profile excludes escape sequences, duplicate names and records longer than 512 JavaScript code units. All amount values must be canonical ASCII decimal strings. Only a negative net can carry a sign. Zero is written as `"0"`. The reader checks each amount against its range and verifies the subtraction. It returns a frozen object with BigInt amounts or throws. Preserve decimal strings when forwarding JSON.

## Compatibility and tests

Keep the default response for existing integrations. A reader that parses numbers into binary64 can confuse 9,007,199,254,740,992 with the next integer. For exact exchange across the entire input domain, update the consumer and explicitly request `--v2`. Reject missing or unexpected schema identifiers. If the producer lacks v2, fail the operation or use a separately verified lossless reader. Never silently retry with numerical conversion. See [RFC 8259 §6](https://www.rfc-editor.org/rfc/rfc8259.html#section-6) and [RFC 7493 §2.2](https://www.rfc-editor.org/rfc/rfc7493.html#section-2.2).

```sh
node verify-cashflow.mjs
node verify-cashflow.mjs ./voro-cashflow
```

The first command tests generated fixtures. The second checks each of 121 ordered input pairs through both native modes, exercises 28 invalid command lines, compares output bytes to exact reference records and checks 36 malformed responses. Every v2 record also passes through a reordering and whitespace change. The fixed 11 × 11 grid stresses binary64 and signed 64-bit boundaries. It does not estimate how often these amounts occur in production.
