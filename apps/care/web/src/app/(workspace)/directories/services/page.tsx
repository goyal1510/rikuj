import { DirectoryList } from "../../../../features/directories/directory-list";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("directory.services"),
};
export default function Page() {
  return <DirectoryList kind="services" />;
}
