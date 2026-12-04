import { pageRegistry } from "../../../../../../../config/navigation";
import { SupplierReturnNew } from "../../../../../../../features/purchasing/supplier-return-new";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.returnForReceipt"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ receipt: string }>;
}) {
  const { receipt } = await params;
  return <SupplierReturnNew key={receipt} receiptId={receipt} />;
}
