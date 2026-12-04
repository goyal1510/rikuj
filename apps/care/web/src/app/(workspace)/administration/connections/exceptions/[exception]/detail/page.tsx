import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ exception: string }>;
}) {
  permanentRedirect(
    pageRegistry.build("admin.deliveryException", await params),
  );
}
