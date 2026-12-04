import { WasteForm } from "../../../../../../features/support/waste-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.wasteNew"),
};
export default function Page() {
  return <WasteForm />;
}
