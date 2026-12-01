import { redirect } from "next/navigation";
import { pageByKey } from "@/config/navigation";
export default function Home() {
  redirect(pageByKey("start.day").path);
}
