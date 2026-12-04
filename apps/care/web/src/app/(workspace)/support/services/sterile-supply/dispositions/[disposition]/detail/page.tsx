import { PackDispositionDetail } from "../../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.packDisposition"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ disposition: string }>;
}) {
  const { disposition } = await params;
  return <PackDispositionDetail key={disposition} publicId={disposition} />;
}
