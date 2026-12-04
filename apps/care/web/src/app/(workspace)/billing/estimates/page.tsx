import { pageRegistry } from "../../../../config/navigation";
import { EstimateList } from "../../../../features/finance/estimate-list";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimates"),
};
export default function Page() {
  return <EstimateList />;
}
