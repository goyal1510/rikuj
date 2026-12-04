import { ClaimSourceList } from "../../../../features/finance/claim-source-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("finance.claims") };
export default function Page() {
  return <ClaimSourceList />;
}
