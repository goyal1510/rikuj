import { pageRegistry } from "../../../../config/navigation";
import { PurchaseRequestList } from "../../../../features/purchasing/request-list";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.requests"),
};
export default function Page() {
  return <PurchaseRequestList />;
}
