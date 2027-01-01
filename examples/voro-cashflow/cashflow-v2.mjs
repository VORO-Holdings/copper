/** Strict reader for the native, flat VORO Cashflow v2 record. Browser and Node. */
const MAX = (1n << 63n) - 1n;
export const SCHEMA = "voro.cashflow.v2";

function cents(text, signed) {
  // Canonical ASCII decimal only. Test the length before converting to BigInt.
  if (typeof text !== "string" || text.length > 20 ||
      !/^(?:0|-?[1-9][0-9]{0,18})$/.test(text)) {
    throw new TypeError("Expected canonical whole-cent decimal text");
  }
  const n = BigInt(text);
  if (n < (signed ? -MAX : 0n) || n > MAX) {
    throw new RangeError("Amount outside the Cashflow range");
  }
  return n;
}

/**
 * Decode one raw JSON response. A parsed object would lose evidence of duplicate keys.
 * The native profile permits JSON whitespace and any field order. Escapes are forbidden.
 */
export function readCashflowV2(raw) {
  if (typeof raw !== "string" || raw.length > 512 || raw.includes("\\")) {
    throw new TypeError("Expected one unescaped Cashflow v2 record");
  }
  const data = JSON.parse(raw);
  // A valid value and key in this profile cannot contain ':'. Counting separators
  // before accepting the parsed object also rules out silently overwritten members.
  if (data === null || typeof data !== "object" || Array.isArray(data) ||
      Object.keys(data).length !== 4 || raw.split(":").length !== 5 ||
      !["schema", "gross_cents", "expense_cents", "net_cents"].every(k => Object.hasOwn(data, k)) ||
      data.schema !== SCHEMA) {
    throw new TypeError("Unexpected Cashflow v2 schema or fields");
  }
  const gross_cents = cents(data.gross_cents, false);
  const expense_cents = cents(data.expense_cents, false);
  const net_cents = cents(data.net_cents, true);
  if (gross_cents - expense_cents !== net_cents) {
    throw new RangeError("Cashflow net does not match its operands");
  }
  return Object.freeze({ schema: SCHEMA, gross_cents, expense_cents, net_cents });
}
