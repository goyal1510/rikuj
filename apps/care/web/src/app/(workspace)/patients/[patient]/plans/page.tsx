import { pageRegistry } from "../../../../../config/navigation";
import { PlanList } from "../../../../../features/clinical/plan-list";
export const metadata = { title: pageRegistry.browserTitle("patient.plans") };
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <PlanList patientId={patient} />;
}
