import { redirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.followUpLegacy"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ followup: string }>;
}) {
  const { followup } = await params;
  redirect(pageRegistry.build("clinical.followUpDetail", { followup }));
}
