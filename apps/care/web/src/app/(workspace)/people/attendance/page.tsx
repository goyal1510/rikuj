import { WorkforceAttendanceList } from "../../../../features/people/attendance-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.attendance"),
};
export default function Page() {
  return <WorkforceAttendanceList />;
}
