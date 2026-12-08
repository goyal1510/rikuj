import { isCivilDate } from "./civil-date";
/** Display an actual instant in the explicitly selected care site's timezone. Civil dates use civil-date.ts. */
export function formatInstant(value: string, timeZone: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) throw new RangeError("Invalid Instant");
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(date);
}

/** Calendar date of an actual instant in the explicitly selected site's timezone. */
export function civilDateAtInstant(value: string, timeZone: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) throw new RangeError("Invalid Instant");
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: string) =>
    parts.find((part) => part.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Identify a recorded account by meaning and audit time without presenting an internal reference as its name. */
export function formatRecordedLabel(
  label: string,
  recordedAt: string,
  timeZone: string,
) {
  return `${label} — Recorded ${formatInstant(recordedAt, timeZone)}`;
}

/** Order explicit ISO instants without discarding sub-millisecond source precision. */
export function compareInstants(left: string, right: string): number {
  const parts = (value: string) => {
    const match =
      /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.(\d+))?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(
        value,
      );
    const milliseconds = new Date(value).getTime();
    if (!match || !isCivilDate(match[1]!) || !Number.isFinite(milliseconds))
      throw new RangeError("Invalid Explicit Instant");
    return { milliseconds, remainder: (match[2] ?? "").slice(3) };
  };
  const a = parts(left),
    b = parts(right);
  if (a.milliseconds !== b.milliseconds)
    return a.milliseconds < b.milliseconds ? -1 : 1;
  const width = Math.max(a.remainder.length, b.remainder.length);
  const restA = a.remainder.padEnd(width, "0"),
    restB = b.remainder.padEnd(width, "0");
  return restA === restB ? 0 : restA < restB ? -1 : 1;
}
