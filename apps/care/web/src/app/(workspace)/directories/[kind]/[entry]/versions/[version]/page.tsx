import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
import { DirectoryDetail } from "../../../../../../../features/directories/directory-detail";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("directory.version"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ kind: string; entry: string; version: string }>;
}) {
  const { kind, entry, version } = await params;
  const number = recordVersionFromParameter(version);
  if (number === undefined) notFound();
  return <DirectoryDetail kind={kind} publicId={entry} version={number} />;
}
