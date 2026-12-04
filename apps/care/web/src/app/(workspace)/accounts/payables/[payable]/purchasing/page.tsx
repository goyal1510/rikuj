import { PayableSourceDetail } from "../../../../../../features/finance/payable-source-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.payablePurchasing"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ payable: string }>;
}) {
  const { payable } = await params;
  return (
    <PayableSourceDetail
      key={payable}
      publicId={payable}
      section="purchasing"
    />
  );
}
