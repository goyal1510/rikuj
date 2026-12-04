import { pageRegistry } from "../../../../../../config/navigation";
import { PlanEditor } from "../../../../../../features/clinical/plan-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.planedit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string }>;
}) {
  const { plan } = await params;
  return <PlanEditor publicId={plan} />;
}
