import { DialysisList } from "../../../../features/dialysis/pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.dialysis"),
};
export default function Page() {
  return <DialysisList />;
}
