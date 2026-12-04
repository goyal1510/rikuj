import { SterileCycleForm } from "../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileCycleNew"),
};
export default function Page() {
  return <SterileCycleForm />;
}
