import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ refund: string }>;
}) {
  const { refund } = await params;
  permanentRedirect(pageRegistry.build("finance.refund", { refund }));
}
