import { DialysisDetail } from "../../../../../../features/dialysis/pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("specialty.dialysisRelated"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ session: string }>;
}) {
  const { session } = await params;
  return <DialysisDetail key={session} publicId={session} section="related" />;
}
