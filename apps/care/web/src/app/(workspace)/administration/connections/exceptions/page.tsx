import { DeliveryExceptionList } from "../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.deliveryExceptions"),
};
export default function Page() {
  return <DeliveryExceptionList />;
}
