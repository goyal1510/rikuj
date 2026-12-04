import { pageRegistry } from "../../../../../../config/navigation";
import { SupplyDetail } from "../../../../../../features/pharmacy/supply-detail";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.supplyFulfilment"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ supply: string }>;
}) {
  const { supply } = await params;
  return <SupplyDetail publicId={supply} section="fulfilment" />;
}
