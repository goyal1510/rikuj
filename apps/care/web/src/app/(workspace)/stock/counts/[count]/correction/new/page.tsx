import { pageRegistry } from "../../../../../../../config/navigation";
import { StockCountNew } from "../../../../../../../features/stock/count-new";
export const metadata = {
  title: pageRegistry.browserTitle("stock.countCorrection"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ count: string }>;
}) {
  const { count } = await params;
  return <StockCountNew key={count} correctionId={count} />;
}
