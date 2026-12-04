import { pageRegistry } from "../../../../../config/navigation";
import { FulfilmentDetail } from "../../../../../features/pharmacy/fulfilment-pages";
export const metadata = {
  title: pageRegistry.browserTitle("pharmacy.fulfilmentDetail"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ fulfilment: string }>;
}) {
  const { fulfilment } = await params;
  return (
    <FulfilmentDetail
      key={fulfilment}
      publicId={fulfilment}
      section="request"
    />
  );
}
