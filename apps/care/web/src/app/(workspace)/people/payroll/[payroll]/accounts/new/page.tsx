import { PayrollDetail } from "../../../../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../../../../config/navigation";

export const metadata = {
  title: pageRegistry.browserTitle("people.payrollAccountNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ payroll: string }>;
}) {
  const { payroll } = await params;
  return <PayrollDetail key={payroll} publicId={payroll} section="capture" />;
}
