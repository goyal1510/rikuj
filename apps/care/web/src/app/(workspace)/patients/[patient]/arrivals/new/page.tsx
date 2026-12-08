import { pageRegistry } from "../../../../../../config/navigation";
import { PatientWalkIn } from "../../../../../../features/scheduling/patient-walk-in";
export const metadata = { title: pageRegistry.browserTitle("patient.walkIn") };
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientWalkIn patientId={patient} />;
}
