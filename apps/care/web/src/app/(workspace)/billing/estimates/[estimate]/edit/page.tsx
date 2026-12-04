import { pageRegistry } from "../../../../../../config/navigation";
import { EstimateEditor } from "../../../../../../features/finance/estimate-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.estimateEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ estimate: string }>;
}) {
  const { estimate } = await params;
  return <EstimateEditor key={`${estimate}`} publicId={estimate} />;
}
