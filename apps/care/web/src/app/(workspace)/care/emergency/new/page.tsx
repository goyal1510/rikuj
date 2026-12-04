import { EmergencyNew } from "../../../../../features/emergency/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.emergencyNew"),
};
export default function Page() {
  return <EmergencyNew />;
}
