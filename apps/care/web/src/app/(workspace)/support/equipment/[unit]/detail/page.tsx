import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.equipmentUnit", await params));
}
