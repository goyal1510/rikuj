import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ tariff: string }>;
}) {
  permanentRedirect(pageRegistry.build("admin.rateDetail", await params));
}
