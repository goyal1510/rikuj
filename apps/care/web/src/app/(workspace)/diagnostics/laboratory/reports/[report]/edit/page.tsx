import { pageRegistry } from "../../../../../../../config/navigation";
import { LabReportEditor } from "../../../../../../../features/laboratory/report-editor";
export const metadata = { title: pageRegistry.browserTitle("lab.reportedit") };
export default async function Page({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  return <LabReportEditor publicId={report} />;
}
