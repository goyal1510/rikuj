import { pageRegistry } from "../../../../../../config/navigation";
import { PatientCare } from "../../../../../../features/patients/patient-care";
export const metadata = {
  title: pageRegistry.browserTitle("patient.careHospital"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientCare publicId={patient} section="hospital" />;
}
