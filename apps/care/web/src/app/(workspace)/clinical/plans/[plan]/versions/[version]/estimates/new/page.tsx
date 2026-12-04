import { pageRegistry } from "../../../../../../../../../config/navigation";
import { EstimateEditor } from "../../../../../../../../../features/finance/estimate-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimateForPlan"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string; version: string }>;
}) {
  const { plan, version } = await params;
  return (
    <EstimateEditor
      key={`${plan}:${version}`}
      planId={plan}
      planVersion={Number(version)}
    />
  );
}
