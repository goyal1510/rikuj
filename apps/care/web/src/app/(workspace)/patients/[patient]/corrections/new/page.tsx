import { CorrectionNew } from "../../../../../../features/documents/correction-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.patientCorrectionNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <CorrectionNew key={patient} patientId={patient} />;
}
