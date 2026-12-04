import { WorkforceAttendanceForm } from "../../../../../features/people/attendance-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.attendanceNew"),
};
export default function Page() {
  return <WorkforceAttendanceForm />;
}
