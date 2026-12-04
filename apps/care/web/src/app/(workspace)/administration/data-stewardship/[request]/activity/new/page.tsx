import { StewardshipDetail } from "../../../../../../../features/configuration/stewardship-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.stewardshipActivity"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return (
    <StewardshipDetail key={request} publicId={request} section="activity" />
  );
}
