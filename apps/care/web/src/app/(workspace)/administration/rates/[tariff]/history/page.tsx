import { RateDetail } from "../../../../../../features/setup/rate-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.rateHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ tariff: string }>;
}) {
  const values = await params;
  return (
    <RateDetail
      key={values.tariff}
      publicId={values.tariff}
      section="history"
    />
  );
}
