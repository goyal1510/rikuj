import { pageRegistry } from "../../../../../../../config/navigation";
import { SpecimenDetail } from "../../../../../../../features/laboratory/specimen-detail";
export const metadata = {
  title: pageRegistry.browserTitle("lab.specimenActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ specimen: string }>;
}) {
  const { specimen } = await params;
  return <SpecimenDetail publicId={specimen} section="lab.specimenActivity" />;
}
