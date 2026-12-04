import { pageRegistry } from "../../../../config/navigation";
import { ManagementOverview } from "../../../../features/reports/management-overview";
import type { ReportRangeQuery } from "../../../../features/reports/report-range-query";
export const metadata = {
  title: pageRegistry.browserTitle("management.overview"),
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<ReportRangeQuery>;
}) {
  const query = await searchParams;
  const initialRange = { from: query.from, through: query.through };
  return (
    <ManagementOverview
      key={JSON.stringify(initialRange)}
      initialRange={initialRange}
    />
  );
}
