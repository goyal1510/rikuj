import { pageRegistry } from "../../../config/navigation";
import { InboxPage } from "../../../features/personal/inbox-page";
export const metadata = { title: pageRegistry.browserTitle("personal.inbox") };
export default function Page() {
  return <InboxPage />;
}
