import { pageRegistry } from "../../../../config/navigation";
import { AccessPage } from "../../../../features/setup/access-page";
export const metadata = {
  title: pageRegistry.browserTitle("administration.access"),
};
export default function Page() {
  return <AccessPage />;
}
