import { pageRegistry } from "../../../../../config/navigation";
import { BillEditor } from "../../../../../features/finance/bill-editor";
export const metadata = { title: pageRegistry.browserTitle("finance.billNew") };
export default function Page() {
  return <BillEditor />;
}
