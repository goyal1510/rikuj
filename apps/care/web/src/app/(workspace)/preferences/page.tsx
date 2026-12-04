import { pageRegistry } from "../../../config/navigation";
import { PersonalPreferencesPage } from "../../../features/personal/preferences-page";
export const metadata = {
  title: pageRegistry.browserTitle("personal.preferences"),
};
export default function Page() {
  return <PersonalPreferencesPage />;
}
