import { pageRegistry } from "../../../../../config/navigation";
import { PerformedWorkDetail } from "../../../../../features/clinical/performed-work-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <PerformedWorkDetail publicId={work} />;
}

export const metadata = {
  title: pageRegistry.browserTitle("clinical.workrecord"),
};
