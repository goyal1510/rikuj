import { ChargeDetail } from "../../../../../../features/finance/charge-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.chargeHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string }>;
}) {
  const { charge } = await params;
  return <ChargeDetail key={charge} publicId={charge} section="history" />;
}
