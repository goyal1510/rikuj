import { SupportServicesHome } from "../../../../features/support/service-overview";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.services"),
};
export default function Page() {
  return <SupportServicesHome />;
}
