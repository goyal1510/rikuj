import { DialysisNew } from "../../../../../features/dialysis/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.dialysisNew"),
};
export default function Page() {
  return <DialysisNew />;
}
