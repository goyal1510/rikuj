import { pageRegistry } from "../../../../../../config/navigation";
import { SupplyReturnDetail } from "../../../../../../features/pharmacy/return-detail";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.returnReceipt"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ return: string }>;
}) {
  const { return: publicId } = await params;
  return <SupplyReturnDetail publicId={publicId} section="receipt" />;
}
