import { CorrectionDetail } from "../../../../../../features/documents/correction-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("records.correctionHistory") };
export default async function Page({ params }: { params: Promise<{ request: string }> }) {
 const { request } = await params;
 return <CorrectionDetail key={request} publicId={request} section="history" />;
}
