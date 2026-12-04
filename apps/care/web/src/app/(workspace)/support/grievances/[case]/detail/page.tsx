import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ case: string }>;
}) {
  permanentRedirect(
    pageRegistry.build("support.grievanceDetail", await params),
  );
}
