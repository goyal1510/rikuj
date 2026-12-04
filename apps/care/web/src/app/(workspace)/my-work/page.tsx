import { pageRegistry } from "../../../config/navigation";
import { MyWork } from "../../../features/start/my-work";
export const metadata = { title: pageRegistry.browserTitle("start.work") };
export default async function Page() {
  return <MyWork />;
}
