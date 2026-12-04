import { HomeHandoverList } from "../../../../features/home-services/handover-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.pending") };
export default function Page() {
  return <HomeHandoverList />;
}
