import { RateDetail } from "../../../../../../../features/setup/rate-detail";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("admin.rateVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ tariff: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <RateDetail key={values.tariff} publicId={values.tariff} version={number} />
  );
}
