import { WorkforceAttendanceDetail } from "../../../../../../features/people/attendance-pages";
import { pageRegistry } from "../../../../../../config/navigation";

export const metadata = {
  title: pageRegistry.browserTitle("people.attendanceAssignment"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ attendance: string }>;
}) {
  const { attendance } = await params;
  return (
    <WorkforceAttendanceDetail
      key={attendance}
      publicId={attendance}
      section="assignment"
    />
  );
}
