import { MaternityDetail } from "../../../../../../features/maternity/pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.maternityChildren"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <MaternityDetail key={work} publicId={work} section="children" />;
}
