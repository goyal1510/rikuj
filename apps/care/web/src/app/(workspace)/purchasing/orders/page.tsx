import { pageRegistry } from "../../../../config/navigation";
import { PurchaseOrderList } from "../../../../features/purchasing/order-list";
export const metadata = { title: pageRegistry.browserTitle("purchase.orders") };
export default function Page() {
  return <PurchaseOrderList />;
}
