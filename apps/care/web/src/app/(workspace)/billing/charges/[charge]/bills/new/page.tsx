import { pageRegistry } from "../../../../../../../config/navigation";
import { BillEditor } from "../../../../../../../features/finance/bill-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.billForCharge"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string }>;
}) {
  const { charge } = await params;
  return <BillEditor key={`${charge}`} chargeId={charge} />;
}
