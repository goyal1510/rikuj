import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ charge: string; version: string }>;
}) {
  const { charge, version } = await params;
  permanentRedirect(
    pageRegistry.build("finance.chargeVersion", { charge, version }),
  );
}
