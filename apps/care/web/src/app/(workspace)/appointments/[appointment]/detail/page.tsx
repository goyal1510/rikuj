import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ appointment: string }>;
}) {
  const { appointment } = await params;
  permanentRedirect(pageRegistry.build("schedule.detail", { appointment }));
}
