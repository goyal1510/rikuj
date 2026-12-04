import { pageRegistry } from "../../../../config/navigation";
import { StockMovementList } from "../../../../features/stock/movement-list";
export const metadata = { title: pageRegistry.browserTitle("stock.movements") };
export default function Page() {
  return <StockMovementList />;
}
