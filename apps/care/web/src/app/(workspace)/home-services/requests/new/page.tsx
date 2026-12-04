import { HomeRequestForm } from "../../../../../features/home-services/request-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.requestNew") };
export default function Page() {
  return <HomeRequestForm />;
}
