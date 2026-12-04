import { HomeEquipmentList } from "../../../../features/home-services/equipment-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.equipment") };
export default function Page() {
  return <HomeEquipmentList />;
}
