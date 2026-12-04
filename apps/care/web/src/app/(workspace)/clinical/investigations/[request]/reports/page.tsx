import { pageRegistry } from "../../../../../../config/navigation";
import { InvestigationDetail } from "../../../../../../features/diagnostics/investigation-detail";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.requestHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <InvestigationDetail publicId={request} section="history" />;
}
