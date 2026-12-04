import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ settlement: string }>;
}) {
  const { settlement } = await params;
  permanentRedirect(
    pageRegistry.build("finance.settlementDetail", { settlement }),
  );
}
