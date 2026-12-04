import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ fulfilment: string }>;
}) {
  const { fulfilment } = await params;
  permanentRedirect(
    pageRegistry.build("pharmacy.fulfilmentDetail", { fulfilment }),
  );
}
