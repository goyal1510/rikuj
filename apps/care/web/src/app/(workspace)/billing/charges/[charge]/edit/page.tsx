import { pageRegistry } from "../../../../../../config/navigation";
import { ChargeEditor } from "../../../../../../features/finance/charge-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.chargeEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string }>;
}) {
  const { charge } = await params;
  return <ChargeEditor key={`${charge}`} publicId={charge} />;
}
