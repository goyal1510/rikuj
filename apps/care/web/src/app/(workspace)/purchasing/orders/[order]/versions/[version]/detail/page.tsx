import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ order: string; version: string }>;
}) {
  const { order, version } = await params;
  permanentRedirect(pageRegistry.build("purchase.version", { order, version }));
}
