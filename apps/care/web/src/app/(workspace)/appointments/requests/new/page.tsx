import { AppointmentRequestNew } from "../../../../../features/scheduling/request-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.requestNew"),
};
export default function Page() {
  return <AppointmentRequestNew />;
}
