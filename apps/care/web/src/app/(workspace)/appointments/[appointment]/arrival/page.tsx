import { pageRegistry } from "../../../../../config/navigation";
import { AppointmentDetail } from "../../../../../features/scheduling/appointment-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ appointment: string }>;
}) {
  const { appointment } = await params;
  return <AppointmentDetail publicId={appointment} section="arrival" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("schedule.detailArrival"),
};
