import { EngagementList } from "../../../../features/people/engagement-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.engagements"),
};
export default function Page() {
  return <EngagementList />;
}
