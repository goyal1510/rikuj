import { PresentationEditor } from "../../../../../../features/configuration/presentation-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.templateEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ configuration: string }>;
}) {
  const { configuration } = await params;
  return <PresentationEditor key={configuration} publicId={configuration} />;
}
