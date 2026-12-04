import { MyDay } from "../../../features/start/my-day";
import { pageRegistry } from "../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("start.day") };
export default function Page() {
  return <MyDay />;
}
