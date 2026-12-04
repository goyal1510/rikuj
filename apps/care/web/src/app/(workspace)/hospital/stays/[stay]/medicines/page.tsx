import { HospitalStayPage } from "../../../../../../features/hospital/stay-page";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("hospital.medicines"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ stay: string }>;
}) {
  const { stay } = await params;
  return (
    <HospitalStayPage key={stay} publicId={stay} section="hospital.medicines" />
  );
}
