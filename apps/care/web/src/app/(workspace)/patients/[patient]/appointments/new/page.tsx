import { pageRegistry } from "../../../../../../config/navigation";
import { AppointmentNew } from "../../../../../../features/scheduling/appointment-new";
export const metadata = {
  title: pageRegistry.browserTitle("patient.appointmentNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <AppointmentNew patientId={patient} />;
}
