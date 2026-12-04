import { ServiceOfferingDetail } from "../../../../../../../features/setup/facility-setup";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.serviceOfferSessions"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ offering: string }>;
}) {
  const values = await params;
  return (
    <ServiceOfferingDetail key={values.offering} publicId={values.offering} section="sessions" />
  );
}
