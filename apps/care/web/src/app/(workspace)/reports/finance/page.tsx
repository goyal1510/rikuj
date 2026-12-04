import { ReportQueryBoundary } from "../../../../features/reports/report-query-boundary";
import { FinancialReport } from "../../../../features/reports/financial-report";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("management.finance"),
};
export default function Page() {
  return (
    <ReportQueryBoundary>
      <FinancialReport />
    </ReportQueryBoundary>
  );
}
