import { SchedulesPage } from "../../../../features/setup/schedules-page";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("admin.schedules") };
export default function Page() {
  return <SchedulesPage />;
}
