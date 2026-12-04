import { pageRegistry } from "../../../../../../../config/navigation";
import { LabReferralDetail } from "../../../../../../../features/laboratory/referral-pages";
export const metadata = {
  title: pageRegistry.browserTitle("lab.referralActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ referral: string }>;
}) {
  const { referral } = await params;
  return (
    <LabReferralDetail key={referral} publicId={referral} section="activity" />
  );
}
