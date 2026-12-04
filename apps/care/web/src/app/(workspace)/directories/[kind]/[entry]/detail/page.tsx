import { redirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("directory.original"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ kind: string; entry: string }>;
}) {
  const { kind, entry } = await params;
  redirect(pageRegistry.build("directory.detail", { kind, entry }));
}
