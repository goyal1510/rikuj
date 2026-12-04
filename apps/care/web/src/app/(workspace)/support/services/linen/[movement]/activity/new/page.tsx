import { LinenDetail } from "../../../../../../../../features/support/linen-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.linenActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ movement: string }>;
}) {
  const { movement } = await params;
  return <LinenDetail key={movement} publicId={movement} section="activity" />;
}
