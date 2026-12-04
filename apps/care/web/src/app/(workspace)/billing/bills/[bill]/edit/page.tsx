import { pageRegistry } from "../../../../../../config/navigation";
import { BillEditor } from "../../../../../../features/finance/bill-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.billEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ bill: string }>;
}) {
  const { bill } = await params;
  return <BillEditor key={`${bill}`} publicId={bill} />;
}
