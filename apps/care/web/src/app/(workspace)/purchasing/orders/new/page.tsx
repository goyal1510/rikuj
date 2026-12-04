import { pageRegistry } from "../../../../../config/navigation";
import { PurchaseOrderEditor } from "../../../../../features/purchasing/order-editor";
export const metadata = { title: pageRegistry.browserTitle("purchase.new") };
export default function Page() {
  return <PurchaseOrderEditor />;
}
