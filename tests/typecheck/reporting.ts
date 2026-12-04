import type {
  FinancialReportKind,
  FinancialReportFilter,
} from "../../packages/contracts/care/src/reporting-view";
import type { ReportSelection } from "../../packages/contracts/care/src/saved-report-view";
const filter: FinancialReportFilter = "reports";
const selection: ReportSelection = { kind: "finance", sourceKind: filter };
// @ts-expect-error An aggregate filter is not another financial record type.
const recordKind: FinancialReportKind = "reports";
void selection;
void recordKind;
