import { HomeHandoverNew } from "../../../../../../../features/home-services/handover-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.handoverNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  return <HomeHandoverNew key={service} serviceId={service} />;
}
