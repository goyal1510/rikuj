import { PackHandoffForm } from "../../../../../../../../../features/support/pack-handoff-pages";
import { pageRegistry } from "../../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.packHandoffNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ pack: string }>;
}) {
  const { pack } = await params;
  return <PackHandoffForm key={pack} packId={pack} />;
}
