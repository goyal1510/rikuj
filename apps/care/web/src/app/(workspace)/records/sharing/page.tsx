import { DisclosureList } from "../../../../features/documents/disclosure-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("records.release") };
export default function Page() {
  return <DisclosureList />;
}
