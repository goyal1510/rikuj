import { SterileSetDetail } from "../../../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileSetVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ set: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <SterileSetDetail key={values.set} publicId={values.set} version={number} />
  );
}
