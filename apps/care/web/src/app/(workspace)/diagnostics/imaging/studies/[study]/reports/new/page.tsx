import { pageRegistry } from "../../../../../../../../config/navigation";
import { ImagingReportNew } from "../../../../../../../../features/imaging/report-new";
export const metadata = {
  title: pageRegistry.browserTitle("imaging.reportNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ study: string }>;
}) {
  const { study } = await params;
  return <ImagingReportNew studyId={study} />;
}
