import { HomeArrangementDetail } from "../../../../../../features/home-services/arrangement-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.arrangementEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ arrangement: string }>;
}) {
  const { arrangement } = await params;
  return (
    <HomeArrangementDetail key={arrangement} publicId={arrangement} edit />
  );
}
