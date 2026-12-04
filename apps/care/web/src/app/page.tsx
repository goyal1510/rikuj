import { redirect } from "next/navigation";
import { pageRegistry } from "../config/navigation";
export default function Home() {
  redirect(pageRegistry.build("start.day"));
}
