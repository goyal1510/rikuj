import { ReferralDetail } from "../../../../../../features/coordination/referral-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("records.referralActivity") };
export default async function Page({ params }: { params: Promise<{ referral: string }> }) {
  const { referral } = await params;
  return <ReferralDetail key={referral} publicId={referral} section="activity" />;
}
