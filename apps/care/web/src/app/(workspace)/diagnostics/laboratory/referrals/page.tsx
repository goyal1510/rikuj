import { LabReferralList } from "../../../../../features/laboratory/referral-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("lab.referral") };
export default function Page() {
  return <LabReferralList />;
}
