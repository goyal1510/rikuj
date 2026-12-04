import { ConsultationReview } from "../../../../../../../features/clinical/consultation-review";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.signreview"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string; version: string }>;
}) {
  const value = await params;
  return (
    <ConsultationReview
      publicId={value.consultation}
      versionId={value.version}
    />
  );
}
