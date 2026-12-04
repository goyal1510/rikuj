import { FundingCaseNew } from "../../../../../features/finance/funding-case-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.fundingNew"),
};
export default function Page() {
  return <FundingCaseNew />;
}
