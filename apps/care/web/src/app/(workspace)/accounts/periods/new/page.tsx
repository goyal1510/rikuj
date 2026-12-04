import { PeriodReviewEditor } from "../../../../../features/finance/period-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.periodNew"),
};
export default function Page() {
  return <PeriodReviewEditor />;
}
