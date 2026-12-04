import { TheatreDetail } from "../../../../../features/theatre/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.otDetail"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <TheatreDetail key={work} publicId={work} />;
}
