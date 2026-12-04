import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
import { ChargeDetail } from "../../../../../../../../features/finance/charge-detail";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.chargeVersionBills"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string; version: string }>;
}) {
  const { charge, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <ChargeDetail
      key={charge}
      publicId={charge}
      version={selected}
      section="bills"
    />
  );
}
