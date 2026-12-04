import { LabReferralForm } from "../../../../../../features/laboratory/referral-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("lab.referralNew") };
export default function Page() {
  return <LabReferralForm />;
}
