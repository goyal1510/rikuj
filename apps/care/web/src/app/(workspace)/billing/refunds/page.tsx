import { RefundSourceList } from "../../../../features/finance/refund-source-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("finance.refunds") };
export default function Page() {
  return <RefundSourceList />;
}
