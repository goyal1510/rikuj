import { CorrectionList } from "../../../../features/documents/correction-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.corrections"),
};
export default function Page() {
  return <CorrectionList />;
}
