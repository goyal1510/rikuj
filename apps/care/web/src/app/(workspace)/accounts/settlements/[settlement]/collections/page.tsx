import { SettlementDetail } from "../../../../../../features/finance/settlement-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.settlementCollections"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ settlement: string }>;
}) {
  const { settlement } = await params;
  return (
    <SettlementDetail
      key={settlement}
      publicId={settlement}
      section="collections"
    />
  );
}
