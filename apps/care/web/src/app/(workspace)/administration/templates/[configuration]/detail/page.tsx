import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ configuration: string }>;
}) {
  permanentRedirect(pageRegistry.build("admin.templateDetail", await params));
}
