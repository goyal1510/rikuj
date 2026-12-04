import { FacilityWorkList } from "../../../../features/support/facility-work-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.facilities"),
};
export default function Page() {
  return <FacilityWorkList />;
}
