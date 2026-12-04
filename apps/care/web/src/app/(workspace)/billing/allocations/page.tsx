import { AllocationReviewPage } from "../../../../features/finance/source-balance-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.applications"),
};
export default function Page() {
  return <AllocationReviewPage />;
}
