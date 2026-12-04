import { pageRegistry } from "../../../../../../../config/navigation";
import { LabRequestDetail } from "../../../../../../../features/laboratory/request-detail";
export const metadata = {
  title: pageRegistry.browserTitle("lab.requestSpecimens"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <LabRequestDetail publicId={request} section="lab.requestSpecimens" />;
}
