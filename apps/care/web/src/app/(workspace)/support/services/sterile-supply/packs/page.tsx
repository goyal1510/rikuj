import { SterilePackList } from "../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterilePacks"),
};
export default function Page() {
  return <SterilePackList />;
}
