import { LinenList } from "../../../../../features/support/linen-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("support.linen") };
export default function Page() {
  return <LinenList />;
}
