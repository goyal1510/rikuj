import { pageRegistry } from "../../../../config/navigation";
import { PerformedWorkList } from "../../../../features/clinical/performed-work-list";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.performedWork"),
};
export default async function Page() {
  return <PerformedWorkList />;
}
