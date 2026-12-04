import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ count: string }>;
}) {
  const { count } = await params;
  permanentRedirect(pageRegistry.build("stock.countDetail", { count }));
}
