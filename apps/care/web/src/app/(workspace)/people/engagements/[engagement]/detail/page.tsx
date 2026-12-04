import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ engagement: string }>;
}) {
  permanentRedirect(pageRegistry.build("people.engagement", await params));
}
