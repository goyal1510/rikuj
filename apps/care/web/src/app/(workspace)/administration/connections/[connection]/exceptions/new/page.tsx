import { DeliveryExceptionNew } from "../../../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.deliveryExceptionNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ connection: string }>;
}) {
  const { connection } = await params;
  return <DeliveryExceptionNew key={connection} connectionId={connection} />;
}
