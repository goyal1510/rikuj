import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
import { EstimateDetail } from "../../../../../../../../features/finance/estimate-detail";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimateVersionItems"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ estimate: string; version: string }>;
}) {
  const { estimate, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <EstimateDetail
      key={estimate}
      publicId={estimate}
      version={selected}
      section="items"
    />
  );
}
