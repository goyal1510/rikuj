import { pageRegistry } from "../../../../../config/navigation";
import { StockCountNew } from "../../../../../features/stock/count-new";
export const metadata = { title: pageRegistry.browserTitle("stock.countNew") };
export default function Page() {
  return <StockCountNew />;
}
