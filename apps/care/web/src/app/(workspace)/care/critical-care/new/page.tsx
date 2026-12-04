import { CriticalCareNew } from "../../../../../features/critical-care/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.criticalNew"),
};
export default function Page() {
  return <CriticalCareNew />;
}
