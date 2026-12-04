import { pageRegistry } from "../../../../../../../../config/navigation";
import { PlanDetail } from "../../../../../../../../features/clinical/plan-detail";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.planVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string; version: string }>;
}) {
  const value = await params;
  return <PlanDetail publicId={value.plan} versionNumber={value.version} />;
}
