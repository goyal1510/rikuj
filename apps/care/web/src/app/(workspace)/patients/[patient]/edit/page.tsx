import { pageRegistry } from "../../../../../config/navigation";
import { PatientForm } from "../../../../../features/patients/patient-form";
export const metadata = { title: pageRegistry.browserTitle("patient.edit") };
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientForm publicId={patient} />;
}
