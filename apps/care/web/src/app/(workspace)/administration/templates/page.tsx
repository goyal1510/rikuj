import { PresentationList } from "../../../../features/configuration/presentation-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("admin.templates") };
export default function Page() {
  return <PresentationList />;
}
