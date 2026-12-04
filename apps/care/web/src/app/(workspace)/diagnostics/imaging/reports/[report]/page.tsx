import { pageRegistry } from "../../../../../../config/navigation";
import { ImagingReportDetail } from "../../../../../../features/imaging/report-detail";
export const metadata = { title: pageRegistry.browserTitle("imaging.report") };
export default async function Page({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  return <ImagingReportDetail publicId={report} />;
}
