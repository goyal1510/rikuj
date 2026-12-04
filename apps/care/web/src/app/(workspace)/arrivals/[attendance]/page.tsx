import { ArrivalDetail } from "../../../../features/scheduling/arrival-detail";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.arrivalDetail"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ attendance: string }>;
}) {
  const { attendance } = await params;
  return <ArrivalDetail publicId={attendance} />;
}
