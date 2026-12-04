import { pageRegistry } from "../../../../../config/navigation";
import { StockCountDetail } from "../../../../../features/stock/count-detail";
export const metadata = {
  title: pageRegistry.browserTitle("stock.countDetail"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ count: string }>;
}) {
  const { count } = await params;
  return <StockCountDetail publicId={count} section="count" />;
}
