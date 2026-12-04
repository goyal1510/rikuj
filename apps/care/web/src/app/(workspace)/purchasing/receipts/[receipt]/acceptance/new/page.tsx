import { pageRegistry } from "../../../../../../../config/navigation";
import { GoodsReceiptDetail } from "../../../../../../../features/purchasing/receipt-detail";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.receiptAcceptanceNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ receipt: string }>;
}) {
  const { receipt } = await params;
  return (
    <GoodsReceiptDetail
      key={receipt}
      publicId={receipt}
      section="acceptance-new"
    />
  );
}
