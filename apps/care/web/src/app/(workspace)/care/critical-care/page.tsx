import { CriticalCareList } from "../../../../features/critical-care/pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.critical"),
};
export default function Page() {
  return <CriticalCareList />;
}
