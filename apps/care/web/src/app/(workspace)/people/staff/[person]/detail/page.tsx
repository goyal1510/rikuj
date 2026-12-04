import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ person: string }>;
}) {
  const p = await params;
  permanentRedirect(pageRegistry.build("people.person", p));
}
