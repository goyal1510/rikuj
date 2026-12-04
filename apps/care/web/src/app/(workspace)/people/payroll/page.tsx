import { PayrollList } from "../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("people.payroll") };
export default function Page() {
  return <PayrollList />;
}
