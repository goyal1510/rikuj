import { formatCivilDate } from "@rikuj/values/civil-date";
/** Field metadata owns meaning; date-only workforce values never become midnight instants. */
export function workforceFieldValue(
  field: { mode: string },
  value: string | undefined,
) {
  if (!value) return "Not Recorded";
  return field.mode === "date" ? formatCivilDate(value) : value;
}
