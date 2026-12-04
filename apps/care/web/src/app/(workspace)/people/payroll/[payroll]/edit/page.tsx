import { PayrollEditor } from "../../../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.payrollEdit"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ payroll: string }>;
}) {
  const { payroll } = await params;
  return <PayrollEditor key={payroll} publicId={payroll} />;
}
