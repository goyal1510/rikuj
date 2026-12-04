import { SavedReportViews } from "../../../../features/reports/saved-views-page";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("management.saved"),
};
export default function Page() {
  return <SavedReportViews />;
}
