import { FundingCaseDetail } from "../../../../../../../features/finance/funding-case-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.fundingActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ case: string }>;
}) {
  const { case: publicId } = await params;
  return (
    <FundingCaseDetail key={publicId} publicId={publicId} section="activity" />
  );
}
