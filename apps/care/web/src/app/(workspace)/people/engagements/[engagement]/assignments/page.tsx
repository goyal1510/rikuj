import { EngagementDetail } from "../../../../../../features/people/engagement-pages";
import { pageRegistry } from "../../../../../../config/navigation";

export const metadata = {
  title: pageRegistry.browserTitle("people.engagementAssignments"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ engagement: string }>;
}) {
  const { engagement } = await params;
  return (
    <EngagementDetail
      key={engagement}
      publicId={engagement}
      section="assignments"
    />
  );
}
