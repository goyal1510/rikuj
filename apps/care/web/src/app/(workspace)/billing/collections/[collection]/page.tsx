import { CollectionDetail } from "../../../../../features/finance/collection-detail";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.collection"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  return (
    <CollectionDetail
      key={collection}
      publicId={collection}
      section="overview"
    />
  );
}
