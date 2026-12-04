import {
  reportSelectionSchema,
  type ReportSelection,
} from "@rikuj/care-contracts/saved-report-view";
import { pageRegistry } from "../../config/navigation";
export function savedReportHref(input: ReportSelection) {
  const selection = reportSelectionSchema.parse(input),
    query = new URLSearchParams();
  let path: string;
  switch (selection.kind) {
    case "flow":
      path = pageRegistry.build("management.flow");
      query.set("from", selection.range.from);
      query.set("through", selection.range.through);
      query.set("cohort", selection.cohort);
      break;
    case "resource":
      path = pageRegistry.build("management.resources");
      query.set("cohort", selection.cohort);
      break;
    case "work":
      path = pageRegistry.build("management.work");
      query.set("cohort", selection.cohort);
      break;
    case "finance":
      path = pageRegistry.build("management.finance");
      query.set("kind", selection.sourceKind);
      break;
  }
  return path + "?" + query.toString();
}

import {
  flowCohortOptions,
  stockReportMetricDefinitions,
  workReportMetricDefinitions,
  financialReportKinds,
} from "@rikuj/care-contracts/reporting-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
export function savedReportSelectionText(value: ReportSelection) {
  if (!reportSelectionSchema.safeParse(value).success)
    return "Selection Needs Review";
  switch (value.kind) {
    case "flow":
      return `${formatCivilDate(value.range.from)} – ${formatCivilDate(value.range.through)} · ${flowCohortOptions.find((option) => option.value === value.cohort)!.label}`;
    case "resource":
      return stockReportMetricDefinitions.find(
        (option) => option.key === value.cohort,
      )!.label;
    case "work":
      return value.cohort === "all"
        ? "All Accessible Recorded Work"
        : workReportMetricDefinitions.find(
            (option) => option.key === value.cohort,
          )!.label;
    case "finance":
      return financialReportKinds.find(
        (option) => option.value === value.sourceKind,
      )!.label;
  }
}
