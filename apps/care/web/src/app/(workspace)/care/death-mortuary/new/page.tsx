import { pageRegistry } from "../../../../../config/navigation";
import { MortuaryNew } from "../../../../../features/mortuary/pages";
export default function Page() {
  return <MortuaryNew />;
}

export const metadata = {
  title: pageRegistry.browserTitle("specialty.deathNew"),
};
