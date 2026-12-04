import { notFound } from "next/navigation";
import { pageRegistry } from "../../../../../config/navigation";
import { PrescriptionEditor } from "../../../../../features/clinical/prescription-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.prescriptionNew"),
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    patient?: string | string[];
    consultation?: string | string[];
  }>;
}) {
  const query = await searchParams;
  if (Array.isArray(query.patient) || Array.isArray(query.consultation))
    notFound();
  return (
    <PrescriptionEditor
      key={`${query.patient ?? ""}/${query.consultation ?? ""}`}
      preset={{ patient: query.patient, consultation: query.consultation }}
    />
  );
}
