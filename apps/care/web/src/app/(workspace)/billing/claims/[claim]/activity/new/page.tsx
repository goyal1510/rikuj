import { ClaimSourceDetail } from "../../../../../../../features/finance/claim-source-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("finance.claimActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ claim: string }>;
}) {
  const { claim } = await params;
  return <ClaimSourceDetail key={claim} publicId={claim} section="activity" />;
}
