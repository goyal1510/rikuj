import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ assignment: string }>;
}) {
  permanentRedirect(pageRegistry.build("people.assignment", await params));
}
