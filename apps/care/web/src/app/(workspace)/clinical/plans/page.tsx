import { pageRegistry } from "../../../../config/navigation";
import { PlanList } from "../../../../features/clinical/plan-list";
export const metadata = { title: pageRegistry.browserTitle("clinical.plans") };
export default async function Page() {
  return <PlanList />;
}
