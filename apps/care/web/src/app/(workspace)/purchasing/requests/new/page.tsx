import { pageRegistry } from "../../../../../config/navigation";
import { PurchaseRequestNew } from "../../../../../features/purchasing/request-new";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.requestNew"),
};
export default function Page() {
  return <PurchaseRequestNew />;
}
