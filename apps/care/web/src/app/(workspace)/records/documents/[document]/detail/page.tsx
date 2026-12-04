import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({ params }: { params: Promise<{ document: string }> }) {
 const { document } = await params;
 permanentRedirect(pageRegistry.build("records.document",{document}));
}
