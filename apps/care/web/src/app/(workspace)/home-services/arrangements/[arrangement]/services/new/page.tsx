import { HomeServiceNew } from "../../../../../../../features/home-services/service-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.arrangementServiceNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ arrangement: string }>;
}) {
  const { arrangement } = await params;
  return <HomeServiceNew key={arrangement} arrangementId={arrangement} />;
}
