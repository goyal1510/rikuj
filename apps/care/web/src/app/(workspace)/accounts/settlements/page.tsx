import { SettlementList } from "../../../../features/finance/settlement-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.settlement"),
};
export default function Page() {
  return <SettlementList />;
}
