import { AssignmentForm } from "../../../../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.assignmentForEngagement"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ engagement: string }>;
}) {
  const { engagement } = await params;
  return <AssignmentForm key={engagement} engagementId={engagement} />;
}
