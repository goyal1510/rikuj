import { FulfilmentForm } from "../../../../../../../features/pharmacy/fulfilment-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.fulfilmentForSupply"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ supply: string }>;
}) {
  const { supply } = await params;
  return <FulfilmentForm key={supply} supplyId={supply} />;
}
