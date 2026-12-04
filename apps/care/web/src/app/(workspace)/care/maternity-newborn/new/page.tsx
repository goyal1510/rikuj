import { MaternityNew } from "../../../../../features/maternity/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.maternityNew"),
};
export default function Page() {
  return <MaternityNew />;
}
