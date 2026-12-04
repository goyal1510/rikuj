import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ cycle: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.sterileCycle", await params));
}
