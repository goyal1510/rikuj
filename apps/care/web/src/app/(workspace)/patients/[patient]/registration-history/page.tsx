import { pageRegistry } from "../../../../../config/navigation";
import { PatientDetail } from "../../../../../features/patients/patient-detail";
export const metadata = {
  title: pageRegistry.browserTitle("patient.registrationHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientDetail publicId={patient} section="history" />;
}
