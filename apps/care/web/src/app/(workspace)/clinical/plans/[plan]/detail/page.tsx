import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ plan: string }>;
}) {
  const { plan } = await params;
  permanentRedirect(pageRegistry.build("clinical.plan", { plan }));
}
