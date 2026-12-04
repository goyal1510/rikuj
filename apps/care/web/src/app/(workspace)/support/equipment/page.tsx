import { EquipmentList } from "../../../../features/support/equipment-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.equipment"),
};
export default function Page() {
  return <EquipmentList />;
}
