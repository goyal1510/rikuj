import { ReportQueryBoundary } from "../../../../features/reports/report-query-boundary";
import { ResourceReport } from "../../../../features/reports/resource-report";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("management.resources"),
};
export default function Page() {
  return (
    <ReportQueryBoundary>
      <ResourceReport />
    </ReportQueryBoundary>
  );
}
