import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ order: string }>;
}) {
  const { order } = await params;
  permanentRedirect(pageRegistry.build("purchase.order", { order }));
}
