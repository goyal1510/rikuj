import { DeliveryExceptionDetail } from "../../../../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.deliveryExceptionActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ exception: string }>;
}) {
  const { exception } = await params;
  return (
    <DeliveryExceptionDetail
      key={exception}
      publicId={exception}
      section="activity"
    />
  );
}
