import { pageRegistry } from "../../../../../config/navigation";
import { EstimateEditor } from "../../../../../features/finance/estimate-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimateNew"),
};
export default function Page() {
  return <EstimateEditor />;
}
