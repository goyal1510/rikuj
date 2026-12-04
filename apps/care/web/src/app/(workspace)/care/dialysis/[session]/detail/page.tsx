import { redirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ session: string }>;
}) {
  const { session } = await params;
  redirect(pageRegistry.build("specialty.dialysisDetail", { session }));
}
