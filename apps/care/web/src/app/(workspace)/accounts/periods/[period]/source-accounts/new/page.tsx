import { PeriodReviewDetail } from "../../../../../../../features/finance/period-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.periodAccountNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  return (
    <PeriodReviewDetail key={period} publicId={period} section="capture" />
  );
}
