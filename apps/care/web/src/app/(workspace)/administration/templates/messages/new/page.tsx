import { PresentationEditor } from "../../../../../../features/configuration/presentation-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.templateNew"),
};
export default function Page() {
  return <PresentationEditor kind="message_template" />;
}
