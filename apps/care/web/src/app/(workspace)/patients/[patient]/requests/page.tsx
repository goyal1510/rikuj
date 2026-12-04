import { pageRegistry } from "../../../../../config/navigation";
import { ConversationList } from "../../../../../features/coordination/conversation-list";
export const metadata = {
  title: pageRegistry.browserTitle("patient.requests"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <ConversationList patientId={patient} />;
}
