import { permanentRedirect } from "next/navigation";
import { pageRegistry } from "../../../../../../config/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ attendance: string }>;
}) {
  permanentRedirect(
    pageRegistry.build("people.attendanceDetail", await params),
  );
}
