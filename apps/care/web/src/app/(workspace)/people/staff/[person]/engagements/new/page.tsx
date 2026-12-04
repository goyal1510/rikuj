import { EngagementForm } from "../../../../../../../features/people/engagement-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("people.engagementNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ person: string }>;
}) {
  const { person } = await params;
  return <EngagementForm key={person} personId={person} />;
}
