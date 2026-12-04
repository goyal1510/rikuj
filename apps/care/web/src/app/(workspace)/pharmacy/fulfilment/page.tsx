import { FulfilmentList } from "../../../../features/pharmacy/fulfilment-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.fulfilment"),
};
export default function Page() {
  return <FulfilmentList />;
}
