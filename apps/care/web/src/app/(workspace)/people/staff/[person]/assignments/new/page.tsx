import { AssignmentForm } from "../../../../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.assignmentForPerson"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ person: string }>;
}) {
  const { person } = await params;
  return <AssignmentForm key={person} personId={person} />;
}
