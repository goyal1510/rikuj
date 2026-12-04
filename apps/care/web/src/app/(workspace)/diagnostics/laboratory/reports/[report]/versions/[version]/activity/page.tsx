import { pageRegistry } from "../../../../../../../../../config/navigation";
import { LabReportDetail } from "../../../../../../../../../features/laboratory/report-detail";
export const metadata = {
  title: pageRegistry.browserTitle("lab.reportActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ report: string; version: string }>;
}) {
  const { report, version } = await params;
  return (
    <LabReportDetail
      publicId={report}
      version={Number(version)}
      section="activity"
    />
  );
}
