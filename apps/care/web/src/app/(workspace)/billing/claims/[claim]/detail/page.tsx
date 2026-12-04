import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ claim: string }>;
}) {
  const { claim } = await params;
  permanentRedirect(pageRegistry.build("finance.claim", { claim }));
}
