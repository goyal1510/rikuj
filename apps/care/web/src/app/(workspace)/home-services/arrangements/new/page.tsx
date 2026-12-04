import { HomeArrangementNew } from "../../../../../features/home-services/arrangement-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.arrangementNew"),
};
export default function Page() {
  return <HomeArrangementNew />;
}
