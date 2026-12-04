import { PackDispositionForm } from "../../../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.packDispositionNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ pack: string }>;
}) {
  const { pack } = await params;
  return <PackDispositionForm key={pack} packId={pack} />;
}
