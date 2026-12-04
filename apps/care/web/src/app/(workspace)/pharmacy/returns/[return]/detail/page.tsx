import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ return: string }>;
}) {
  const { return: publicId } = await params;
  permanentRedirect(
    pageRegistry.build("pharmacy.returnDetail", { return: publicId }),
  );
}
