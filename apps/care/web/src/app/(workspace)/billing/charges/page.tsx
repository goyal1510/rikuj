import { pageRegistry } from "../../../../config/navigation";
import { ChargeList } from "../../../../features/finance/charge-list";
export const metadata = { title: pageRegistry.browserTitle("finance.charges") };
export default function Page() {
  return <ChargeList />;
}
