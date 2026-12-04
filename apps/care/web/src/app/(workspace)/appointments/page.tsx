import { AppointmentList } from "../../../features/scheduling/appointment-list";
import { pageRegistry } from "../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.calendar"),
};
export default function Page() {
  return <AppointmentList />;
}
