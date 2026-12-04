import { pageRegistry } from "../../../../../config/navigation";
import { GoodsReceiptNew } from "../../../../../features/purchasing/receipt-new";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.receiptNew"),
};
export default function Page() {
  return <GoodsReceiptNew />;
}
