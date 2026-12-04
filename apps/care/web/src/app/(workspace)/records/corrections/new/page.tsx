import { CorrectionNew } from "../../../../../features/documents/correction-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.correctionNew"),
};
export default function Page() {
  return <CorrectionNew />;
}
