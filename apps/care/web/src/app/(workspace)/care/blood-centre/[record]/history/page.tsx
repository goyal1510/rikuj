import { pageRegistry } from "../../../../../../config/navigation";
import { BloodDetail } from "../../../../../../features/blood-service/pages";
export default async function Page({
  params,
}: {
  params: Promise<{ record: string }>;
}) {
  const { record } = await params;
  return <BloodDetail publicId={record} section="history" />;
}

export const metadata = {
  title: pageRegistry.browserTitle("specialty.bloodHistory"),
};
