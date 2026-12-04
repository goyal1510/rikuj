import { EmergencyDetail } from "../../../../../../features/emergency/pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.emergencyPatientRecords"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <EmergencyDetail key={work} publicId={work} section="related" />;
}
