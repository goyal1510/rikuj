import { TheatreList } from "../../../../features/theatre/pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("specialty.ot") };
export default function Page() {
  return <TheatreList />;
}
