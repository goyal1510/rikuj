import { pageRegistry } from "../../../../../../config/navigation";
import { FollowUpDetail } from "../../../../../../features/clinical/follow-up-detail";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.followUpHandover"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ followup: string }>;
}) {
  const { followup } = await params;
  return <FollowUpDetail publicId={followup} section="handover" />;
}
