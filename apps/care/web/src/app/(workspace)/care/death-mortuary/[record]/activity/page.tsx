import { pageRegistry } from "../../../../../../config/navigation";
import { MortuaryDetail } from "../../../../../../features/mortuary/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ record: string }>;
}) {
  const { record } = await params;
  return <MortuaryDetail publicId={record} section="activity" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("specialty.deathActivity"),
};
