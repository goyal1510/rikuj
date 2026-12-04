import { pageRegistry } from "../../../../../config/navigation";
import { StockNew } from "../../../../../features/stock/stock-new";
export const metadata = { title: pageRegistry.browserTitle("stock.new") };
export default function Page() {
  return <StockNew />;
}
