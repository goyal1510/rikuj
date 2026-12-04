import { RatesPage } from "../../../../features/setup/rates-page";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("admin.rates") };
export default function Page() {
  return <RatesPage />;
}
