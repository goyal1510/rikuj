import { PayableSourceList } from "../../../../features/finance/payable-source-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.payables"),
};
export default function Page() {
  return <PayableSourceList />;
}
