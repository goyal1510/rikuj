import { pageRegistry } from "../../../../../../../../../config/navigation";
import { ClinicalSourcePage } from "../../../../../../../../../features/clinical/clinical-source-page";
export default async function Page({
  params,
}: {
  params: Promise<{
    consultation: string;
    observation: string;
    version: string;
  }>;
}) {
  const input = await params;
  return (
    <ClinicalSourcePage
      consultation={input.consultation}
      record={input.observation}
      kind="observation"
      version={input.version}
    />
  );
}
export const metadata = {
  title: pageRegistry.browserTitle("clinical.observationVersion"),
};
