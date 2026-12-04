import { pageRegistry } from "../../../../../../../../../../config/navigation";
import { LabWorkNew } from "../../../../../../../../../../features/laboratory/work-new";
export const metadata = { title: pageRegistry.browserTitle("lab.workNew") };
export default async function Page({
  params,
}: {
  params: Promise<{ request: string; item: string }>;
}) {
  const { request, item } = await params;
  return <LabWorkNew requestId={request} itemId={item} />;
}
