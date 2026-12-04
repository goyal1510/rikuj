import { ConnectionList } from "../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.integrations"),
};
export default function Page() {
  return <ConnectionList />;
}
