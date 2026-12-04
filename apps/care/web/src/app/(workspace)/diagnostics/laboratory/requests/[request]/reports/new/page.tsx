import { pageRegistry } from "../../../../../../../../config/navigation";
import { LabReportEditor } from "../../../../../../../../features/laboratory/report-editor";
export const metadata = { title: pageRegistry.browserTitle("lab.reportNew") };
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <LabReportEditor requestId={request} />;
}
