import { pageRegistry } from "../../../../../../../../config/navigation";
import { PurchaseOrderDetail } from "../../../../../../../../features/purchasing/order-detail";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.versionDeliveries"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ order: string; version: string }>;
}) {
  const { order, version } = await params;
  return (
    <PurchaseOrderDetail
      key={`${order}:${version}`}
      publicId={order}
      version={Number(version)}
      section="deliveries"
    />
  );
}
