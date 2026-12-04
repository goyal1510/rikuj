import { pageRegistry } from "../../../../../../config/navigation";
import { PurchaseOrderEditor } from "../../../../../../features/purchasing/order-editor";
export const metadata = { title: pageRegistry.browserTitle("purchase.edit") };
export default async function Page({
  params,
}: {
  params: Promise<{ order: string }>;
}) {
  const { order } = await params;
  return <PurchaseOrderEditor key={order} publicId={order} />;
}
