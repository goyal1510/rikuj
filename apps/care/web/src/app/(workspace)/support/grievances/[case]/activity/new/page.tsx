import { SupportCaseDetail } from "../../../../../../../features/support/case-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.grievanceActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ case: string }>;
}) {
  const values = await params;
  return (
    <SupportCaseDetail
      key={values.case}
      publicId={values.case}
      kind="grievance"
      section="activity"
    />
  );
}
