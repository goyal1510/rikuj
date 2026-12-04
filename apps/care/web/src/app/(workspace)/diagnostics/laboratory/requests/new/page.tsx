import { pageRegistry } from "../../../../../../config/navigation";
import { LabRequestNew } from "../../../../../../features/laboratory/request-new";
export const metadata = { title: pageRegistry.browserTitle("lab.new") };
export default function Page() {
  return <LabRequestNew />;
}
