import { ConsultationEditor } from "../../../../../../features/clinical/consultation-editor";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("clinical.edit") };
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string }>;
}) {
  const value = await params;
  return <ConsultationEditor publicId={value.consultation} />;
}
