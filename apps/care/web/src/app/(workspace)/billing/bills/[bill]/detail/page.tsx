import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ bill: string }>;
}) {
  const p = await params;
  permanentRedirect(pageRegistry.build("finance.bill", p));
}
