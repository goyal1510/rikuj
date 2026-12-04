import { EngagementDetail } from "../../../../../../../features/people/engagement-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("people.engagementVersion"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ engagement: string; version: string }>;
}) {
  const { engagement, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <EngagementDetail
      key={engagement}
      publicId={engagement}
      section="overview"
      version={selected}
    />
  );
}
