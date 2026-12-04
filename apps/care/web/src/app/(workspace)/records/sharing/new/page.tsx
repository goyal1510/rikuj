import { DisclosureNew } from "../../../../../features/documents/disclosure-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.releaseNew"),
};
export default function Page() {
  return <DisclosureNew />;
}
