import { pageRegistry } from "../../../../../config/navigation";
import { FollowUpNew } from "../../../../../features/clinical/follow-up-new";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.followUpNew"),
};
export default async function Page() {
  return <FollowUpNew />;
}
