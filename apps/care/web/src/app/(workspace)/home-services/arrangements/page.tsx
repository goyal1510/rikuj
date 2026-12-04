import { HomeArrangementList } from "../../../../features/home-services/arrangement-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("home.agreements") };
export default function Page() {
  return <HomeArrangementList />;
}
