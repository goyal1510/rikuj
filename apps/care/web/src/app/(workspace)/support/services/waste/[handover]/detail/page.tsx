import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ handover: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.wasteHandover", await params));
}
