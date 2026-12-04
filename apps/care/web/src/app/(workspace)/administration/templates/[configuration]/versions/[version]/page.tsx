import { PresentationDetail } from "../../../../../../../features/configuration/presentation-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("admin.templateVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ configuration: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <PresentationDetail
      key={values.configuration}
      publicId={values.configuration}
      version={number}
    />
  );
}
