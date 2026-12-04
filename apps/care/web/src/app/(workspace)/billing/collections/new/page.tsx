import { pageRegistry } from "../../../../../config/navigation";
import { CollectionNew } from "../../../../../features/finance/collection-new";
export const metadata = {
  title: pageRegistry.browserTitle("finance.collectionNew"),
};
export default function Page() {
  return <CollectionNew />;
}
