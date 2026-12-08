import { pageRegistry } from "../../../config/navigation";
import { TeamWork } from "../../../features/start/team-work";
export const metadata = { title: pageRegistry.browserTitle("start.team") };
export default function Page() {
  return <TeamWork />;
}
