import { pageRegistry } from "../../../../../../config/navigation";
import { ConsultationRecords } from "../../../../../../features/clinical/consultation-records";
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string }>;
}) {
  const { consultation } = await params;
  return <ConsultationRecords publicId={consultation} section="notes" />;
}

export const metadata = { title: pageRegistry.browserTitle("clinical.notes") };
