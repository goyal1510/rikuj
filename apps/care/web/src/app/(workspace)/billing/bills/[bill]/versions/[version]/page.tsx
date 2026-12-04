import { BillDetail } from "../../../../../../../features/finance/bill-detail";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("finance.billVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ bill: string; version: string }>;
}) {
  const { bill, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <BillDetail
      key={bill}
      publicId={bill}
      version={selected}
      section="overview"
    />
  );
}
