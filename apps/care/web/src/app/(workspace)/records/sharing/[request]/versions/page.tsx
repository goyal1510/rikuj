import { DisclosureDetail } from "../../../../../../features/documents/disclosure-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("records.releaseVersions") };
export default async function Page({params}: { params: Promise<{request:string}> }) {
 const { request } = await params;
 return <DisclosureDetail key={request} publicId={request} section="versions" />;
}
