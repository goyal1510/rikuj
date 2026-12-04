import { pageRegistry } from "../../../../../config/navigation";
import { BloodNew } from "../../../../../features/blood-service/pages";
export default function Page() {
  return <BloodNew />;
}

export const metadata = {
  title: pageRegistry.browserTitle("specialty.bloodNew"),
};
