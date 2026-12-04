import { WasteDetail } from "../../../../../../../features/support/waste-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.wasteComparison"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ handover: string }>;
}) {
  const { handover } = await params;
  return (
    <WasteDetail key={handover} publicId={handover} section="comparison" />
  );
}
