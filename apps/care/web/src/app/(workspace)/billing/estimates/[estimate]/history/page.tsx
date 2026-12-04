import { EstimateDetail } from "../../../../../../features/finance/estimate-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimateHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ estimate: string }>;
}) {
  const { estimate } = await params;
  return (
    <EstimateDetail key={estimate} publicId={estimate} section="history" />
  );
}
