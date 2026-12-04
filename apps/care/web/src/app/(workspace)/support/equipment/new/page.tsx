import { EquipmentForm } from "../../../../../features/support/equipment-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.equipmentNew"),
};
export default function Page() {
  return <EquipmentForm />;
}
