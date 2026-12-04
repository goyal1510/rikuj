import { TheatreNew } from "../../../../../features/theatre/pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("specialty.otNew") };
export default function Page() {
  return <TheatreNew />;
}
