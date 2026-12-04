import { DirectoryList } from "../../../../features/directories/directory-list";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("directory.tests") };
export default function Page() {
  return <DirectoryList kind="tests" />;
}
