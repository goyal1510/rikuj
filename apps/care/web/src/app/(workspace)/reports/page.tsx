import { pageRegistry } from "../../../config/navigation";
import { ReportsHome } from "../../../features/reports/report-pages";
export const metadata = {
  title: pageRegistry.browserTitle("reports.overview"),
};
export default function Page() {
  return <ReportsHome />;
}
