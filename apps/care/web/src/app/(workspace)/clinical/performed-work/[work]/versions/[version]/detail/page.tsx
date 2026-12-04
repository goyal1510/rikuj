import { pageRegistry } from "../../../../../../../../config/navigation";
import { PerformedWorkDetail } from "../../../../../../../../features/clinical/performed-work-detail";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.workVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string; version: string }>;
}) {
  const value = await params;
  return (
    <PerformedWorkDetail publicId={value.work} versionNumber={value.version} />
  );
}
