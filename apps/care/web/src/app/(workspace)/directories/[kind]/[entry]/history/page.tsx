import { DirectoryDetail } from "../../../../../../features/directories/directory-detail";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("directory.history"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ kind: string; entry: string }>;
}) {
  const { kind, entry } = await params;
  return <DirectoryDetail kind={kind} publicId={entry} section="history" />;
}
