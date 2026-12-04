import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ connection: string }>;
}) {
  permanentRedirect(pageRegistry.build("admin.connectionDetail", await params));
}
