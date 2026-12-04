import { AppointmentRequestArrange } from "../../../../../../features/scheduling/request-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.requestArrange"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <AppointmentRequestArrange key={request} publicId={request} />;
}
