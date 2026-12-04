import { SupportCaseForm } from "../../../../../features/support/case-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.incidentNew"),
};
export default function Page() {
  return <SupportCaseForm key="incident" kind="incident" />;
}
