import { pageRegistry } from "../../../../config/navigation";
import { FollowUpList } from "../../../../features/clinical/follow-up-list";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.followup"),
};
export default async function Page() {
  return <FollowUpList />;
}
