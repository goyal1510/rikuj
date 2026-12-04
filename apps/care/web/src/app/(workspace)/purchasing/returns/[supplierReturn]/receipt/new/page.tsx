import { pageRegistry } from "../../../../../../../config/navigation";
import { SupplierReturnDetail } from "../../../../../../../features/purchasing/supplier-return-detail";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.returnReceiptNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ supplierReturn: string }>;
}) {
  const { supplierReturn } = await params;
  return (
    <SupplierReturnDetail
      key={supplierReturn}
      publicId={supplierReturn}
      section="supplierReceipt-new"
    />
  );
}
