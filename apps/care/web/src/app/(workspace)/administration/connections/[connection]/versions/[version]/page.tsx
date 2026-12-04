import { ConnectionDetail } from "../../../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("admin.connectionVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ connection: string; version: string }>;
}) {
  const values = await params;
  const number = recordVersionFromParameter(values.version);
  if (number === undefined) notFound();
  return (
    <ConnectionDetail
      key={values.connection}
      publicId={values.connection}
      version={number}
    />
  );
}
