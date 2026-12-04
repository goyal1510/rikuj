import { EquipmentDetail } from "../../../../../../features/support/equipment-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.equipmentOriginal"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit } = await params;
  return <EquipmentDetail key={unit} publicId={unit} section="original" />;
}
