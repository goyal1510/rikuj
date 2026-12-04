import { pageRegistry } from "../../../../../config/navigation";
import { LabRequestList } from "../../../../../features/laboratory/request-list";
export const metadata = { title: pageRegistry.browserTitle("lab.requests") };
export default function Page() {
  return <LabRequestList />;
}
