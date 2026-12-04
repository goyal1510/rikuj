import { TariffEditor } from "../../../../../features/setup/tariff-editor";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("admin.rateNew") };
export default function Page() {
  return <TariffEditor />;
}
