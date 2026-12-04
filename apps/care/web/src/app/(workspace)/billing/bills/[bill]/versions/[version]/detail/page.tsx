import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ bill: string; version: string }>;
}) {
  const p = await params;
  permanentRedirect(pageRegistry.build("finance.billVersion", p));
}
