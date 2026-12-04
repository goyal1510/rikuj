import { FulfilmentForm } from "../../../../../features/pharmacy/fulfilment-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.fulfilmentNew"),
};
export default function Page() {
  return <FulfilmentForm />;
}
