import {
  reportRangeSchema,
  type ReportRange,
} from "@rikuj/care-contracts/reporting-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { pageRegistry } from "../../config/navigation";
export type ReportRangeQuery = {
  from?: string | string[];
  through?: string | string[];
};
/** Unknown/ambiguous filters have no report range; they must not silently display the configured default's figures. */
export function readReportRangeQuery(
  query: ReportRangeQuery,
  defaultDate: string,
): { draft: ReportRange; range?: ReportRange; error: string } {
  const raw = {
    from: query.from ?? defaultDate,
    through: query.through ?? defaultDate,
  };
  const draft = {
    from: typeof raw.from === "string" ? raw.from : "",
    through: typeof raw.through === "string" ? raw.through : "",
  };
  if (Array.isArray(raw.from) || Array.isArray(raw.through))
    return { draft, error: "Choose One Start Date And One End Date" };
  const parsed = reportRangeSchema.safeParse(raw);
  return parsed.success
    ? { draft, range: parsed.data, error: "" }
    : {
        draft,
        error: validationMessage(parsed.error, "Unable To Read Date Range"),
      };
}
export function overviewRangeHref(range: ReportRange) {
  const valid = reportRangeSchema.parse(range);
  return (
    pageRegistry.build("management.overview") +
    "?" +
    new URLSearchParams(valid).toString()
  );
}
