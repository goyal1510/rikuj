import { SterileSetForm } from "../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileSetNew"),
};
export default function Page() {
  return <SterileSetForm />;
}
