import { pageRegistry } from "../../../../../config/navigation";
import { PatientReferences } from "../../../../../features/patients/patient-references";
export const metadata = {
  title: pageRegistry.browserTitle("patient.references"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientReferences publicId={patient} />;
}
