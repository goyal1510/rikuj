import { ServiceSessionDetail } from "../../../../../../features/setup/session-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.sessionBookings"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ session: string }>;
}) {
  const { session } = await params;
  return (
    <ServiceSessionDetail key={session} publicId={session} section="bookings" />
  );
}
