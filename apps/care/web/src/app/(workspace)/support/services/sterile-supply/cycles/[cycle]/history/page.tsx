import { SterileCycleDetail } from "../../../../../../../../features/support/sterile-processing-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.sterileCycleHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ cycle: string }>;
}) {
  const values = await params;
  return (
    <SterileCycleDetail
      key={values.cycle}
      publicId={values.cycle}
      section="history"
    />
  );
}
