import { pageRegistry } from "../../../../../../config/navigation";
import { CollectionNew } from "../../../../../../features/finance/collection-new";
export const metadata = {
  title: pageRegistry.browserTitle("finance.collectionForPatient"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ patient: string }>;
}) {
  const { patient } = await params;
  return <CollectionNew key={patient} patientId={patient} />;
}
