import { PeriodReviewDetail } from "../../../../../features/finance/period-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("finance.period") };
export default async function Page({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  return (
    <PeriodReviewDetail key={period} publicId={period} section="snapshot" />
  );
}
