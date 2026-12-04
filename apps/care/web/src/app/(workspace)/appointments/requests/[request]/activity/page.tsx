import { pageRegistry } from "../../../../../../config/navigation";
import { AppointmentRequestDetail } from "../../../../../../features/scheduling/request-pages";
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <AppointmentRequestDetail publicId={request} section="activity" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("schedule.requestActivity"),
};
