import { ReceivablesPage } from "../../../../features/finance/source-balance-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.receivables"),
};
export default function Page() {
  return <ReceivablesPage />;
}
