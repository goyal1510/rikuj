import { notFound } from "next/navigation";
import { pageRegistry } from "../../../../../config/navigation";
import { PlanEditor } from "../../../../../features/clinical/plan-editor";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.planNew"),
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
    <PlanEditor
      key={`${query.patient ?? ""}/${query.consultation ?? ""}`}
      preset={{ patient: query.patient, consultation: query.consultation }}
    />
  );
}
