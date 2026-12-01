import { PlannedPage } from "@/features/shell/planned-page";
import { pageByKey } from "@/config/navigation";
const page = pageByKey("management.overview");
export const metadata = { title: page.title + " | Rikuj" };
export default function Page() {
  return <PlannedPage pageKey={page.key} />;
}
