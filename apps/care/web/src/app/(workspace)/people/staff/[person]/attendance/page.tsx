import { StaffPerson } from "../../../../../../features/people/staff-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.personAttendance"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ person: string }>;
}) {
  const { person } = await params;
  return <StaffPerson key={person} publicId={person} section="attendance" />;
}
