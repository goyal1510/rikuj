import { pageRegistry } from "../../../../config/navigation";
import { MortuaryList } from "../../../../features/mortuary/pages";
export default function Page() {
  return <MortuaryList />;
}

export const metadata = { title: pageRegistry.browserTitle("specialty.death") };
