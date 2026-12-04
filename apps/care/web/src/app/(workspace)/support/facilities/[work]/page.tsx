import { FacilityWorkDetail } from "../../../../../features/support/facility-work-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.facilityWork"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <FacilityWorkDetail key={work} publicId={work} section="overview" />;
}
