import { ReportQueryBoundary } from "../../../../features/reports/report-query-boundary";
import { PatientFlowReport } from "../../../../features/reports/report-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("management.flow") };
export default function Page() {
  return (
    <ReportQueryBoundary>
      <PatientFlowReport />
    </ReportQueryBoundary>
  );
}
