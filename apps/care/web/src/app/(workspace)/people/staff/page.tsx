import { StaffList } from "../../../../features/people/staff-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("people.staff") };
export default function Page() {
  return <StaffList />;
}
