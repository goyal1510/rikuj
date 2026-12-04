import { DirectoryNew } from "../../../../../features/directories/directory-new";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("directory.new") };
export default async function Page({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  return <DirectoryNew kind={kind} />;
}
