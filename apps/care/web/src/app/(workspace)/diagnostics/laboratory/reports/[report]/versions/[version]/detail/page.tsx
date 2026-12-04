import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ report: string; version: string }>;
}) {
  const { report, version } = await params;
  permanentRedirect(
    pageRegistry.build("lab.reportVersion", { report, version }),
  );
}
