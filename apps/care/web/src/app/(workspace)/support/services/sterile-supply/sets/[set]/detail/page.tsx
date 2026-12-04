import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.sterileSet", await params));
}
