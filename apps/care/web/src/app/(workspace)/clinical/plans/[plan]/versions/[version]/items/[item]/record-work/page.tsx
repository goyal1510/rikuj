import { pageRegistry } from "../../../../../../../../../../config/navigation";
import { PerformedWorkEditor } from "../../../../../../../../../../features/clinical/performed-work-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.recordPlanWork"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string; version: string; item: string }>;
}) {
  const value = await params;
  return <PerformedWorkEditor planContext={value} />;
}
