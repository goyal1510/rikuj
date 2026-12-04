import { RefundSourceNew } from "../../../../../features/finance/refund-source-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.refundNew"),
};
export default function Page() {
  return <RefundSourceNew />;
}
