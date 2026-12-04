import { PayrollDetail } from "../../../../../../../../features/people/payroll-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("people.payrollVersionEngagement"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ payroll: string; version: string }>;
}) {
  const { payroll, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <PayrollDetail
      key={payroll}
      publicId={payroll}
      section="engagement"
      version={selected}
    />
  );
}
