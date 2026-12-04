import { SavedReportViewDetail } from "../../../../../../features/reports/saved-view-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("management.savedHistory"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const values = await params;
  return (
    <SavedReportViewDetail
      key={values.view}
      publicId={values.view}
      section="history"
    />
  );
}
