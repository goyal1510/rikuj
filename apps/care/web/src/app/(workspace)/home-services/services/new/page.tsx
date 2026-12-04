import { HomeServiceNew } from "../../../../../features/home-services/service-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.serviceNew") };
export default function Page() {
  return <HomeServiceNew />;
}
