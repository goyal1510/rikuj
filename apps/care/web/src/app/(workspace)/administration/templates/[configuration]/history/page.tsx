import { PresentationDetail } from "../../../../../../features/configuration/presentation-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.templateHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ configuration: string }>;
}) {
  const values = await params;
  return (
    <PresentationDetail
      key={values.configuration}
      publicId={values.configuration}
      section="history"
    />
  );
}
