import { pageRegistry } from "../../../../../../../../config/navigation";
import { PrescriptionDetail } from "../../../../../../../../features/clinical/prescription-detail";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.prescriptionVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ prescription: string; version: string }>;
}) {
  const value = await params;
  return (
    <PrescriptionDetail
      publicId={value.prescription}
      versionNumber={value.version}
    />
  );
}
