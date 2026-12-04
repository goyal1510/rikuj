import { pageRegistry } from "../../../../config/navigation";
import { InvestigationList } from "../../../../features/diagnostics/investigation-list";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.investigations"),
};
export default async function Page() {
  return <InvestigationList />;
}
