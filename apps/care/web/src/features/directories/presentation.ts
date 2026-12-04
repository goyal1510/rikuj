import type { DirectoryInput } from "@rikuj/care-contracts/directory-view";
import { isCivilDate, formatCivilDate } from "@rikuj/values/civil-date";
export function directoryValue(input: DirectoryInput, key: string) {
  const value = (input as unknown as Record<string, unknown>)[key];
  if (value === undefined || value === "") return "Not Recorded";
  if (
    key === "effectiveFrom" &&
    typeof value === "string" &&
    isCivilDate(value)
  )
    return formatCivilDate(value);
  if (key === "status") return value === "active" ? "Active" : "Inactive";
  return String(value);
}
