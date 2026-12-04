import { pageRegistry } from "../../../../config/navigation";
import { ConversationList } from "../../../../features/coordination/conversation-list";
export const metadata = {
  title: pageRegistry.browserTitle("operations.requests"),
};
export default function Page() {
  return <ConversationList />;
}
