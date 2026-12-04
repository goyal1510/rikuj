import { ArrivalsPage } from "../../../features/scheduling/arrivals-page";
import { pageRegistry } from "../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("schedule.arrivals"),
};
export default function Page() {
  return <ArrivalsPage />;
}
