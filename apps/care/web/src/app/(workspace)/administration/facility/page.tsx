import { FacilitySetup } from "../../../../features/setup/facility-setup";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("admin.facility") };
export default function Page() {
  return <FacilitySetup />;
}
