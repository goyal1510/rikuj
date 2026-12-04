import { pageRegistry } from "../../../../../config/navigation";
import { SupplierReturnNew } from "../../../../../features/purchasing/supplier-return-new";
export const metadata = {
  title: pageRegistry.browserTitle("purchase.returnNew"),
};
export default function Page() {
  return <SupplierReturnNew />;
}
