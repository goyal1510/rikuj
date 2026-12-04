/** Exact decimal text for presentation. No rounding, conversion or financial policy is selected here. */
export function isDecimalAmount(value: string) {
  return /^-?\d{1,18}(?:\.\d{1,6})?$/.test(value);
}
export function formatINRAmount(value: string) {
  if (!isDecimalAmount(value)) throw new RangeError("Invalid Decimal Amount");
  const negative = value.startsWith("-");
  const [whole = "0", fraction = ""] = value.replace(/^-/, "").split(".");
  const digits = Math.max(2, fraction.length);
  const integer = BigInt(whole);
  const signed = negative ? (integer === 0n ? -0 : -integer) : integer;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
    .formatToParts(signed)
    .map((part) =>
      part.type === "fraction" ? fraction.padEnd(digits, "0") : part.value,
    )
    .join("");
}
export function minorUnitsToDecimal(value: number | bigint, scale = 2) {
  if (typeof value === "number" && !Number.isSafeInteger(value))
    throw new RangeError("Unsafe Minor Amount");
  if (!Number.isInteger(scale) || scale < 0 || scale > 6)
    throw new RangeError("Invalid Decimal Scale");
  const minor = BigInt(value);
  const sign = minor < 0n ? "-" : "";
  const absolute = minor < 0n ? -minor : minor;
  const factor = 10n ** BigInt(scale);
  return `${sign}${absolute / factor}${scale ? "." + String(absolute % factor).padStart(scale, "0") : ""}`;
}

const quantityScale = 1000000n;
function scaledDecimal(value: string) {
  if (!isDecimalAmount(value)) throw new RangeError("Invalid Decimal Amount");
  const negative = value.startsWith("-");
  const [whole = "0", fraction = ""] = value.replace(/^-/, "").split(".");
  const magnitude =
    BigInt(whole) * quantityScale + BigInt(fraction.padEnd(6, "0"));
  return negative ? -magnitude : magnitude;
}
function decimalFromScaled(value: bigint) {
  const sign = value < 0n ? "-" : "";
  const magnitude = value < 0n ? -value : value;
  const fraction = String(magnitude % quantityScale)
    .padStart(6, "0")
    .replace(/0+$/, "");
  const output = `${sign}${magnitude / quantityScale}${fraction ? "." + fraction : ""}`;
  if (!isDecimalAmount(output))
    throw new RangeError("Decimal Result Exceeds Supported Precision");
  return output;
}
/** Exact same-unit arithmetic. Callers own unit compatibility, availability and policy. */
export function addDecimalAmounts(left: string, right: string) {
  return decimalFromScaled(scaledDecimal(left) + scaledDecimal(right));
}
export function subtractDecimalAmounts(left: string, right: string) {
  return decimalFromScaled(scaledDecimal(left) - scaledDecimal(right));
}
export function compareDecimalAmounts(left: string, right: string) {
  const a = scaledDecimal(left),
    b = scaledDecimal(right);
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Exact ascending comparison; unknown values follow known values. Direction/currency ordering stays with the table. */
export function compareOptionalDecimalAmounts(
  left: string | undefined,
  right: string | undefined,
) {
  return left === undefined
    ? right === undefined
      ? 0
      : 1
    : right === undefined
      ? -1
      : compareDecimalAmounts(left, right);
}
