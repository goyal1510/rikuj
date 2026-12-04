import { pageRegistry } from "../../../../config/navigation";
import { BillList } from "../../../../features/finance/bill-list";
export const metadata = { title: pageRegistry.browserTitle("finance.bills") };
export default function Page() {
  return <BillList />;
}
