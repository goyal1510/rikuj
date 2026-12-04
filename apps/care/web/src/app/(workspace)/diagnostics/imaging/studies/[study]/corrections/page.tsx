import { pageRegistry } from "../../../../../../../config/navigation";
import { ImagingStudyDetail } from "../../../../../../../features/imaging/study-detail";
export const metadata = {
  title: pageRegistry.browserTitle("imaging.studyCorrections"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ study: string }>;
}) {
  const { study } = await params;
  return <ImagingStudyDetail publicId={study} section="corrections" />;
}
