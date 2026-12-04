import { FundingCaseList } from "../../../../features/finance/funding-case-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("finance.funding") };
export default function Page() {
  return <FundingCaseList />;
}
