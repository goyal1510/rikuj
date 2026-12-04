import { RefundSourceDetail } from "../../../../../../../features/finance/refund-source-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.refundActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ refund: string }>;
}) {
  const { refund } = await params;
  return (
    <RefundSourceDetail key={refund} publicId={refund} section="activity" />
  );
}
