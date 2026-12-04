import { EmergencyList } from "../../../../features/emergency/pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.emergency"),
};
export default function Page() {
  return <EmergencyList />;
}
