import { PayrollEditor } from "../../../../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.payrollForEngagement"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ engagement: string }>;
}) {
  const { engagement } = await params;
  return <PayrollEditor key={engagement} engagementId={engagement} />;
}
