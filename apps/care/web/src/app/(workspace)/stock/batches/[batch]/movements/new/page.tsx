import { pageRegistry } from "../../../../../../../config/navigation";
import { StockDetail } from "../../../../../../../features/stock/stock-detail";
export const metadata = {
  title: pageRegistry.browserTitle("stock.holdingMovementNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ batch: string }>;
}) {
  const { batch } = await params;
  return <StockDetail key={batch} publicId={batch} section="movement-new" />;
}
