import { pageRegistry } from "../../../../config/navigation";
import { CollectionList } from "../../../../features/finance/collection-list";
export const metadata = {
  title: pageRegistry.browserTitle("finance.collections"),
};
export default function Page() {
  return <CollectionList />;
}
