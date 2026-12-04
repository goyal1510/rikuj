import { WorkforceAttendanceForm } from "../../../../../../../features/people/attendance-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.attendanceForPerson"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ person: string }>;
}) {
  const { person } = await params;
  return <WorkforceAttendanceForm key={person} personId={person} />;
}
