import { pageRegistry } from "../../../../../config/navigation";
import { DocumentCapture } from "../../../../../features/documents/document-capture";
export const metadata = {
  title: pageRegistry.browserTitle("records.documentNew"),
};
export default function Page() {
  return <DocumentCapture />;
}
