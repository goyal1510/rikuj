import { pageRegistry } from "../../../../config/navigation";
import { BloodList } from "../../../../features/blood-service/pages";
export default function Page() {
  return <BloodList />;
}

export const metadata = { title: pageRegistry.browserTitle("specialty.blood") };
