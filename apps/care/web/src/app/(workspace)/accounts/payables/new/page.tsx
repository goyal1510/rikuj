import { PayableSourceNew } from "../../../../../features/finance/payable-source-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.payableNew"),
};
export default function Page() {
  return <PayableSourceNew />;
}
