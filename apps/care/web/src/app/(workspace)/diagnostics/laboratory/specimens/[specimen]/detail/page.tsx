import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ specimen: string }>;
}) {
  const { specimen } = await params;
  permanentRedirect(pageRegistry.build("lab.specimen", { specimen }));
}
