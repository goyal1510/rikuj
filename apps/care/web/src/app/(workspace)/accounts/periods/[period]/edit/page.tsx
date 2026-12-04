import { PeriodReviewEditor } from "../../../../../../features/finance/period-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.periodEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  return <PeriodReviewEditor key={period} publicId={period} />;
}
