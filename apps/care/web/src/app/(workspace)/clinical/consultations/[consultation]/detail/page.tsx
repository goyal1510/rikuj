import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ consultation: string }>;
}) {
  const { consultation } = await params;
  permanentRedirect(pageRegistry.build("clinical.detail", { consultation }));
}
