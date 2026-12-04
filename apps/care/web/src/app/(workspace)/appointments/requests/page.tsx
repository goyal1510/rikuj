import { AppointmentRequestList } from "../../../../features/scheduling/request-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.requests"),
};
export default function Page() {
  return <AppointmentRequestList />;
}
