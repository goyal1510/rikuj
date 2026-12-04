import { notFound } from "next/navigation";
import { InvestigationNew } from "../../../../../features/diagnostics/investigation-new";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.investigationNew"),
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
    <InvestigationNew
      key={`${query.patient ?? ""}/${query.consultation ?? ""}`}
      preset={{ patient: query.patient, consultation: query.consultation }}
    />
  );
}
