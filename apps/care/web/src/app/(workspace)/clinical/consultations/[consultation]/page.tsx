import { pageRegistry } from "../../../../../config/navigation";
import { ConsultationReview } from "../../../../../features/clinical/consultation-review";
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string }>;
}) {
  const { consultation } = await params;
  return <ConsultationReview publicId={consultation} />;
}

export const metadata = { title: pageRegistry.browserTitle("clinical.detail") };
