import { pageRegistry } from "../../../config/navigation";
import { StockList } from "../../../features/stock/stock-list";
export const metadata = { title: pageRegistry.browserTitle("stock.balance") };
export default function Page() {
  return <StockList />;
}
