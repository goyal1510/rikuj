import { DocumentList } from "../../../../features/documents/document-list";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.documents"),
};
export default function Page() {
  return <DocumentList />;
}
