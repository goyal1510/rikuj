import { HomeServiceList } from "../../../../features/home-services/service-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.schedule") };
export default function Page() {
  return <HomeServiceList />;
}
