import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.facilityWork", await params));
}
