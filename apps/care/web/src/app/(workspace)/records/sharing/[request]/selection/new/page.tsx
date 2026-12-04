import { DisclosureSelection } from "../../../../../../../features/documents/disclosure-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("records.releaseSelection"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <DisclosureSelection key={request} publicId={request} />;
}
