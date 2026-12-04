import { pageRegistry } from "../../../../config/navigation";
import { StockCountList } from "../../../../features/stock/count-list";
export const metadata = { title: pageRegistry.browserTitle("stock.counts") };
export default function Page() {
  return <StockCountList />;
}
