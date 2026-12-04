import { SterileSupplyHome } from "../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("support.sterile") };
export default function Page() {
  return <SterileSupplyHome />;
}
