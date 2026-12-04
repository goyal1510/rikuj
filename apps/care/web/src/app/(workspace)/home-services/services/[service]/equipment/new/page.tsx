import { HomeEquipmentNew } from "../../../../../../../features/home-services/equipment-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.serviceEquipmentNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  return <HomeEquipmentNew key={service} serviceId={service} />;
}
