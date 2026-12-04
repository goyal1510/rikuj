import { PeriodReviewList } from "../../../../features/finance/period-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.periodList"),
};
export default function Page() {
  return <PeriodReviewList />;
}
