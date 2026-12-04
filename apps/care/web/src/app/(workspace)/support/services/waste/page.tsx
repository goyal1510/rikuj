import { WasteList } from "../../../../../features/support/waste-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("support.waste") };
export default function Page() {
  return <WasteList />;
}
