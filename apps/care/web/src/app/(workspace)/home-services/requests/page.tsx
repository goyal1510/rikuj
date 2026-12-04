import { HomeRequestList } from "../../../../features/home-services/request-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.intake") };
export default function Page() {
  return <HomeRequestList />;
}
