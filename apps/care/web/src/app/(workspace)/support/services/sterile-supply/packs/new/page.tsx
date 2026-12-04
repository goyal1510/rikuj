import { SterilePackForm } from "../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterilePackNew"),
};
export default function Page() {
  return <SterilePackForm />;
}
