import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ study: string }>;
}) {
  const { study } = await params;
  permanentRedirect(pageRegistry.build("imaging.study", { study }));
}
