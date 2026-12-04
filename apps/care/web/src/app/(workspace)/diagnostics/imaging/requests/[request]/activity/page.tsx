import { pageRegistry } from "../../../../../../../config/navigation";
import { ImagingRequestDetail } from "../../../../../../../features/imaging/request-detail";
export const metadata = {
  title: pageRegistry.browserTitle("imaging.requestActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return (
    <ImagingRequestDetail
      publicId={request}
      section="imaging.requestActivity"
    />
  );
}
