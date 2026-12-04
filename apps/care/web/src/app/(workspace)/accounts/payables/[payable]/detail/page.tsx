import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ payable: string }>;
}) {
  const { payable } = await params;
  permanentRedirect(pageRegistry.build("finance.payable", { payable }));
}
