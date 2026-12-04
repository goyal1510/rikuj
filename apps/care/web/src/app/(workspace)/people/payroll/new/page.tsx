import { PayrollEditor } from "../../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.payrollNew"),
};
export default function Page() {
  return <PayrollEditor />;
}
