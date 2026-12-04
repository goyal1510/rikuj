import { ReportQueryBoundary } from "../../../../features/reports/report-query-boundary";
import { WorkReport } from "../../../../features/reports/work-report";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("management.work") };
export default function Page() {
  return (
    <ReportQueryBoundary>
      <WorkReport />
    </ReportQueryBoundary>
  );
}
