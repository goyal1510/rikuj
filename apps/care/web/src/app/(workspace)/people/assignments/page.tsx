import { AssignmentList } from "../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.assignments"),
};
export default function Page() {
  return <AssignmentList />;
}
