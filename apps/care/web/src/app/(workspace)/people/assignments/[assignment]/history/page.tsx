import { AssignmentDetail } from "../../../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../../../config/navigation";

export const metadata = {
  title: pageRegistry.browserTitle("people.assignmentHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ assignment: string }>;
}) {
  const { assignment } = await params;
  return (
    <AssignmentDetail
      key={assignment}
      publicId={assignment}
      section="history"
    />
  );
}
