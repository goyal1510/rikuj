import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string }>;
}) {
  const { charge } = await params;
  permanentRedirect(pageRegistry.build("finance.charge", { charge }));
}
