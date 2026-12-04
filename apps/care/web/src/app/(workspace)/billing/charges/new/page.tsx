import { pageRegistry } from "../../../../../config/navigation";
import { ChargeEditor } from "../../../../../features/finance/charge-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.chargeNew"),
};
export default function Page() {
  return <ChargeEditor />;
}
