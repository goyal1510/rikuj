import { pageRegistry } from "../../../../../../../../config/navigation";
import { ImagingStudyNew } from "../../../../../../../../features/imaging/study-new";
export const metadata = {
  title: pageRegistry.browserTitle("imaging.studyNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <ImagingStudyNew requestId={request} />;
}
