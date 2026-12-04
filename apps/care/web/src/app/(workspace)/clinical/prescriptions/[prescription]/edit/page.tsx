import { pageRegistry } from "../../../../../../config/navigation";
import { PrescriptionEditor } from "../../../../../../features/clinical/prescription-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.prescriptionEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ prescription: string }>;
}) {
  const { prescription } = await params;
  return <PrescriptionEditor publicId={prescription} />;
}
