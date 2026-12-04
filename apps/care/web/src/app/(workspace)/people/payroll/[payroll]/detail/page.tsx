import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ payroll: string }>;
}) {
  permanentRedirect(pageRegistry.build("people.payrollDetail", await params));
}
