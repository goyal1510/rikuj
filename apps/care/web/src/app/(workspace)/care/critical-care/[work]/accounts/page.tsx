import { CriticalCareDetail } from "../../../../../../features/critical-care/pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.criticalAccounts"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work } = await params;
  return <CriticalCareDetail key={work} publicId={work} section="history" />;
}
