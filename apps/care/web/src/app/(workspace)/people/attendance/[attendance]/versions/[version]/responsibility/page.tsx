import { WorkforceAttendanceDetail } from "../../../../../../../../features/people/attendance-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("people.attendanceVersionAssignment"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ attendance: string; version: string }>;
}) {
  const { attendance, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <WorkforceAttendanceDetail
      key={attendance}
      publicId={attendance}
      section="assignment"
      version={selected}
    />
  );
}
