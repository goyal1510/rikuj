import { pageRegistry } from "../../../../config/navigation";
import { PatientForm } from "../../../../features/patients/patient-form";
export const metadata = { title: pageRegistry.browserTitle("patient.new") };
export default function Page() {
  return <PatientForm />;
}
