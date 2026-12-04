import { AssignmentForm } from "../../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.assignmentNew"),
};
export default function Page() {
  return <AssignmentForm />;
}
