import { SavedReportViewDetail } from "../../../../../../../features/reports/saved-view-detail";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("management.savedVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ view: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <SavedReportViewDetail
      key={values.view}
      publicId={values.view}
      version={number}
    />
  );
}
