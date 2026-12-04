import { SterileCycleDetail } from "../../../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileCycleVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ cycle: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <SterileCycleDetail
      key={values.cycle}
      publicId={values.cycle}
      version={number}
    />
  );
}
