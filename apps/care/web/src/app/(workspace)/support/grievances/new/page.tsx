import { SupportCaseForm } from "../../../../../features/support/case-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.grievanceNew"),
};
export default function Page() {
  return <SupportCaseForm key="grievance" kind="grievance" />;
}
