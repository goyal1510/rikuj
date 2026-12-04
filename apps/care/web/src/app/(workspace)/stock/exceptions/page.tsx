import { pageRegistry } from "../../../../config/navigation";
import { StockList } from "../../../../features/stock/stock-list";
export const metadata = { title: pageRegistry.browserTitle("stock.expiry") };
export default function Page() {
  return <StockList exceptions />;
}
