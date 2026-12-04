import { pageRegistry } from "../../../../../config/navigation";
import { PatientAccount } from "../../../../../features/patients/patient-account";
export const metadata = { title: pageRegistry.browserTitle("patient.account") };
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PatientAccount publicId={patient} />;
}
