import { pageRegistry } from "../../../config/navigation";
import { HelpPage } from "../../../features/personal/help-page";
export const metadata = { title: pageRegistry.browserTitle("personal.help") };
export default function Page() {
  return <HelpPage />;
}
