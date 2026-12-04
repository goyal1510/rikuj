import { HomeEquipmentNew } from "../../../../../features/home-services/equipment-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.equipmentNew"),
};
export default function Page() {
  return <HomeEquipmentNew />;
}
