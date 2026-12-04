import { ClinicalWorklist } from "../../../../features/clinical/clinical-worklist";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("clinical.work") };
export default function Page() {
  return <ClinicalWorklist />;
}
