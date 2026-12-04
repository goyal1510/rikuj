import { ServiceOfferingNew } from "../../../../../../features/setup/facility-setup";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.serviceOfferNew"),
};
export default async function Page() {
  return <ServiceOfferingNew />;
}
