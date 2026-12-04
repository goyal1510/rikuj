import { pageRegistry } from "../../../../../../../../../config/navigation";
import { GoodsReceiptNew } from "../../../../../../../../../features/purchasing/receipt-new";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.receiptForVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ order: string; version: string }>;
}) {
  const { order, version } = await params;
  return <GoodsReceiptNew orderId={order} version={Number(version)} />;
}
