import { AppointmentNew } from "../../../../features/scheduling/appointment-new";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("schedule.new") };
export default function Page() {
  return <AppointmentNew />;
}
