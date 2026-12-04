import { MaternityList } from "../../../../features/maternity/pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.maternity"),
};
export default function Page() {
  return <MaternityList />;
}
