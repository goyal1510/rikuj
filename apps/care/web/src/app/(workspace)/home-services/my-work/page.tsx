import { HomeServiceList } from "../../../../features/home-services/service-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.field") };
export default function Page() {
  return <HomeServiceList own />;
}
