import { pageRegistry } from "../../../../../../../config/navigation";
import { StockCountNew } from "../../../../../../../features/stock/count-new";
export const metadata = {
  title: pageRegistry.browserTitle("stock.countForHolding"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ batch: string }>;
}) {
  const { batch } = await params;
  return <StockCountNew key={batch} holdingId={batch} />;
}
