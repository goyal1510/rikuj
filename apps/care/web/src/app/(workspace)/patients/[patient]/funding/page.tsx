import { pageRegistry } from "../../../../../config/navigation";
import { PatientFunding } from "../../../../../features/patients/patient-funding";
export const metadata = { title: pageRegistry.browserTitle("patient.funding") };
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientFunding publicId={patient} />;
}
