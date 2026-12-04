import { pageRegistry } from "../../../../config/navigation";
import { SupplierReturnList } from "../../../../features/purchasing/supplier-return-list";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.returns"),
};
export default function Page() {
  return <SupplierReturnList />;
}
