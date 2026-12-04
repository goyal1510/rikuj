import { ClaimSourceNew } from "../../../../../features/finance/claim-source-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.claimNew"),
};
export default function Page() {
  return <ClaimSourceNew />;
}
