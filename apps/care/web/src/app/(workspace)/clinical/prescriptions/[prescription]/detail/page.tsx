import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ prescription: string }>;
}) {
  const { prescription } = await params;
  permanentRedirect(
    pageRegistry.build("clinical.prescription", { prescription }),
  );
}
