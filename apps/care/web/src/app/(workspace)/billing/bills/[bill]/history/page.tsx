import { BillDetail } from "../../../../../../features/finance/bill-detail";
import { pageRegistry } from "../../../../../../config/navigation";

export const metadata = {
  title: pageRegistry.browserTitle("finance.billHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ bill: string }>;
}) {
  const { bill } = await params;

  return <BillDetail key={bill} publicId={bill} section="history" />;
}
