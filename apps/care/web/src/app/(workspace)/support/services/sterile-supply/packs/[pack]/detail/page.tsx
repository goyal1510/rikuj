import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ pack: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.sterilePack", await params));
}
