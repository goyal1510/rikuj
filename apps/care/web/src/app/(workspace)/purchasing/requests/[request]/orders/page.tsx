import { pageRegistry } from "../../../../../../config/navigation";
import { PurchaseRequestDetail } from "../../../../../../features/purchasing/request-detail";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.requestOrders"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <PurchaseRequestDetail publicId={request} section="orders" />;
}
