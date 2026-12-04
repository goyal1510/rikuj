import { ConnectionEditor } from "../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.connectionNew"),
};
export default function Page() {
  return <ConnectionEditor />;
}
