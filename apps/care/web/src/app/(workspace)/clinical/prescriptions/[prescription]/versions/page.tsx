import { pageRegistry } from "../../../../../../config/navigation";
import { PrescriptionDetail } from "../../../../../../features/clinical/prescription-detail";
export default async function Page({
  params,
}: {
  params: Promise<{ prescription: string }>;
}) {
  const { prescription } = await params;
  return <PrescriptionDetail publicId={prescription} section="versions" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("clinical.prescriptionVersions"),
};
