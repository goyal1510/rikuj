import { HomeServiceDetail } from "../../../../../../features/home-services/service-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.serviceEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  return <HomeServiceDetail key={service} publicId={service} edit />;
}
