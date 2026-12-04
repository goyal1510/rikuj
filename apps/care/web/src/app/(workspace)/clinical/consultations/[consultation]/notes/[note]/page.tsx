import { pageRegistry } from "../../../../../../../config/navigation";
import { ConsultationReview } from "../../../../../../../features/clinical/consultation-review";
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string; note: string }>;
}) {
  const { consultation, note } = await params;
  return (
    <ConsultationReview
      publicId={consultation}
      versionId={note}
      allowSign={false}
    />
  );
}

export const metadata = {
  title: pageRegistry.browserTitle("clinical.noteVersion"),
};
