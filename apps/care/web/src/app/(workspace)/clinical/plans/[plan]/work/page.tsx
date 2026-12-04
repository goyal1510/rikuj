import { pageRegistry } from "../../../../../../config/navigation";
import { PlanDetail } from "../../../../../../features/clinical/plan-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string }>;
}) {
  const { plan } = await params;
  return <PlanDetail publicId={plan} section="work" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("clinical.planWork"),
};
