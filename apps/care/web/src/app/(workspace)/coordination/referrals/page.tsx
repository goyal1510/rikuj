import { ReferralList } from "../../../../features/coordination/referral-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.referrals"),
};
export default function Page() {
  return <ReferralList />;
}
