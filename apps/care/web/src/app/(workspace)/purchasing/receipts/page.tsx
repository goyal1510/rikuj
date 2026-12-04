import { pageRegistry } from "../../../../config/navigation";
import { GoodsReceiptList } from "../../../../features/purchasing/receipt-list";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.receipts"),
};
export default function Page() {
  return <GoodsReceiptList />;
}
