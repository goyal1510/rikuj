import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  permanentRedirect(pageRegistry.build("support.dietaryRequest", await params));
}
