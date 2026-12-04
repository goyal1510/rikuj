import { SupportCaseList } from "../../../../features/support/case-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.grievances"),
};
export default function Page() {
  return <SupportCaseList kind="grievance" />;
}
