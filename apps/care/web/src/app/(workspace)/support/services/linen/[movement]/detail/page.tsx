import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ movement: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.linenMovement", await params));
}
