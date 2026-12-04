import { DirectoryList } from "../../../../features/directories/directory-list";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("directory.codes") };
export default function Page() {
  return <DirectoryList kind="classifications" />;
}
