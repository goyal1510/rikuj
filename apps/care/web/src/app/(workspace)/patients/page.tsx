import { pageRegistry } from "../../../config/navigation";
import { PatientDirectory } from "../../../features/patients/patient-directory";
export const metadata = { title: pageRegistry.browserTitle("patient.list") };
export default function Page() {
  return <PatientDirectory />;
}
