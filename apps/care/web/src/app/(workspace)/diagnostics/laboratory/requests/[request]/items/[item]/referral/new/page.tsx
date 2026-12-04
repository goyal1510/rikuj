import { LabReferralForm } from "../../../../../../../../../../features/laboratory/referral-pages";
import { pageRegistry } from "../../../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("lab.referralForItem"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string; item: string }>;
}) {
  const { request, item } = await params;
  return (
    <LabReferralForm key={request + item} requestId={request} itemId={item} />
  );
}
