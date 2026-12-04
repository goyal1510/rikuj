import { pageRegistry } from "../../../../../../../config/navigation";
import { PurchaseOrderEditor } from "../../../../../../../features/purchasing/order-editor";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.forRequest"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <PurchaseOrderEditor requestId={request} />;
}
