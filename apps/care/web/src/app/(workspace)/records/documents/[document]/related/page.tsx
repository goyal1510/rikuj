import { DocumentDetail } from "../../../../../../features/documents/document-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("records.documentRelated") };
export default async function Page({ params }: { params: Promise<{ document: string }> }) {
  const { document } = await params;
  return <DocumentDetail key={document} publicId={document} section="related" />;
}
