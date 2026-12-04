import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ supplierReturn: string }>;
}) {
  const { supplierReturn } = await params;
  permanentRedirect(
    pageRegistry.build("purchase.returnDetail", { supplierReturn }),
  );
}
