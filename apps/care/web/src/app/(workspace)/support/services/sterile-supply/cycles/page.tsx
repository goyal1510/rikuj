import { SterileCycleList } from "../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileCycles"),
};
export default function Page() {
  return <SterileCycleList />;
}
