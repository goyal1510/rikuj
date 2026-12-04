import { pageRegistry } from "../../../../../../config/navigation";
import { PerformedWorkEditor } from "../../../../../../features/clinical/performed-work-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.workEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <PerformedWorkEditor publicId={work} />;
}
