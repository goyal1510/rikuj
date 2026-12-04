import { SterileSetDetail } from "../../../../../../../../features/support/sterile-supply-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileSetHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>;
}) {
  const values = await params;
  return (
    <SterileSetDetail
      key={values.set}
      publicId={values.set}
      section="history"
    />
  );
}
