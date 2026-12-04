import { pageRegistry } from "../../../../../../config/navigation";
import { PurchaseOrderDetail } from "../../../../../../features/purchasing/order-detail";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.orderDeliveries"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ order: string }>;
}) {
  const { order } = await params;
  return (
    <PurchaseOrderDetail key={order} publicId={order} section="deliveries" />
  );
}
