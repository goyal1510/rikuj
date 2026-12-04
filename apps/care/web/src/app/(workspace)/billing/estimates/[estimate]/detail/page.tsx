import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ estimate: string }>;
}) {
  const { estimate } = await params;
  permanentRedirect(pageRegistry.build("finance.estimate", { estimate }));
}
