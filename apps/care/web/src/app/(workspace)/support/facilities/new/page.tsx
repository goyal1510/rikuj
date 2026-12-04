import { FacilityWorkForm } from "../../../../../features/support/facility-work-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.facilityWorkNew"),
};
export default function Page() {
  return <FacilityWorkForm />;
}
