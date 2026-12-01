import { MyDay } from "@/features/day/my-day";
import { pageByKey } from "@/config/navigation";
const page = pageByKey("start.day");
export const metadata = { title: page.title + " | Rikuj" };
export default function Page() {
  return <MyDay />;
}
