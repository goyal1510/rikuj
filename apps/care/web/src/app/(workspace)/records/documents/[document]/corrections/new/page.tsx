import { CorrectionNew } from "../../../../../../../features/documents/correction-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.documentCorrectionNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ document: string }>;
}) {
  const { document } = await params;
  return <CorrectionNew key={document} documentId={document} />;
}
