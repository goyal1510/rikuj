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
