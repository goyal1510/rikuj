import { pageRegistry } from "../../../../../../../config/navigation";
import { ChargeEditor } from "../../../../../../../features/finance/charge-editor";
export const metadata = {
  title: pageRegistry.browserTitle("finance.chargeForWork"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <ChargeEditor key={`${work}`} workId={work} />;
}
