import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  permanentRedirect(pageRegistry.build("imaging.report", { report }));
}
