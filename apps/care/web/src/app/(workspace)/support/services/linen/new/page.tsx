import { LinenForm } from "../../../../../../features/support/linen-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.linenNew"),
};
export default function Page() {
  return <LinenForm />;
}
