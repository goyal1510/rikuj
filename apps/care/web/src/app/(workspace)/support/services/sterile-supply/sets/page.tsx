import { SterileSetList } from "../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileSets"),
};
export default function Page() {
  return <SterileSetList />;
}
