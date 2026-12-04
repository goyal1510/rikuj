import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ case: string }>;
}) {
  const { case: publicId } = await params;
  permanentRedirect(
    pageRegistry.build("finance.fundingcase", { case: publicId }),
  );
}
