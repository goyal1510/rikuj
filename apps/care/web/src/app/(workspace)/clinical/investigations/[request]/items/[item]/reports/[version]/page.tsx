import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
import { pageRegistry } from "../../../../../../../../../config/navigation";
import { ReportReview } from "../../../../../../../../../features/diagnostics/report-review";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.reportReview"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string; item: string; version: string }>;
}) {
  const value = await params;
  const number = recordVersionFromParameter(value.version);
  if (number === undefined) notFound();
  return (
    <ReportReview
      requestId={value.request}
      itemId={value.item}
      version={String(number)}
    />
  );
}
