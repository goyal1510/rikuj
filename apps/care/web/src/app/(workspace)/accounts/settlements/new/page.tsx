import { SettlementNew } from "../../../../../features/finance/settlement-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.settlementNew"),
};
export default function Page() {
  return <SettlementNew />;
}
