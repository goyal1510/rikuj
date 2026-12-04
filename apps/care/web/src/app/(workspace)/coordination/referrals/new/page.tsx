import { ReferralNew } from "../../../../../features/coordination/referral-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.referralNew"),
};
export default function Page() {
  return <ReferralNew />;
}
