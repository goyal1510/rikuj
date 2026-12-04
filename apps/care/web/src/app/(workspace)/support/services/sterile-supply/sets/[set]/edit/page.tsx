import { SterileSetDetail } from "../../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileSetEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>;
}) {
  const { set } = await params;
  return <SterileSetDetail key={set} publicId={set} edit />;
}
