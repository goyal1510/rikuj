import { pageRegistry } from "../../../../../../../config/navigation";
import { SupplyReturnNew } from "../../../../../../../features/pharmacy/return-new";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.returnForSupply"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ supply: string }>;
}) {
  const { supply } = await params;
  return <SupplyReturnNew initialSupplyId={supply} />;
}
