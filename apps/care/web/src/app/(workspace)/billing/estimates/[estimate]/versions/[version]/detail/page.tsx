import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ estimate: string; version: string }>;
}) {
  const { estimate, version } = await params;
  permanentRedirect(
    pageRegistry.build("finance.estimateVersion", { estimate, version }),
  );
}
