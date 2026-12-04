import { pageRegistry } from "../../../../config/navigation";
import { PrescriptionList } from "../../../../features/clinical/prescription-list";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.prescriptions"),
};
export default async function Page() {
  return <PrescriptionList />;
}
