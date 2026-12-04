import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ referral: string }>;
}) {
  const { referral } = await params;
  permanentRedirect(pageRegistry.build("lab.referralDetail", { referral }));
}
