/** Prevent driver Date conversion from losing microseconds or shifting civil dates. */
function serializeExact(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'bigint') return value.toString();
  throw new TypeError('Exact database values require strings, not Date or floating-point numbers');
}
const identity = (value: string): string => value;
export const losslessTypes = {
  civilDate: { to: 1082, from: [1082], serialize: serializeExact, parse: identity },
  timestampWithZone: { to: 1184, from: [1184], serialize: serializeExact, parse: identity },
  exactNumeric: { to: 1700, from: [1700], serialize: serializeExact, parse: identity },
  exactBigint: { to: 20, from: [20], serialize: (value: unknown) => typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : serializeExact(value), parse: identity },
};
