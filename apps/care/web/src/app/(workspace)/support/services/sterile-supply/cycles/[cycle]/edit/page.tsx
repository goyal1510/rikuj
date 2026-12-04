import { SterileCycleDetail } from "../../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileCycleEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ cycle: string }>;
}) {
  const { cycle } = await params;
  return <SterileCycleDetail key={cycle} publicId={cycle} edit />;
}
