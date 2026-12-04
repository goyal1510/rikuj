import { SterilePackDetail } from "../../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterilePackDispositions"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ pack: string }>;
}) {
  const { pack } = await params;
  return (
    <SterilePackDetail key={pack} publicId={pack} section="dispositions" />
  );
}
