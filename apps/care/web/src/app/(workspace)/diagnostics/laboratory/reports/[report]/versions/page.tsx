import { pageRegistry } from "../../../../../../../config/navigation";
import { LabReportDetail } from "../../../../../../../features/laboratory/report-detail";
export const metadata = {
  title: pageRegistry.browserTitle("lab.reportVersions"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  return <LabReportDetail publicId={report} section="versions" />;
}
