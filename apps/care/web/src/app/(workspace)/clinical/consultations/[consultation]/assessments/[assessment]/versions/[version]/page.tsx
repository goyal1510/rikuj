import { pageRegistry } from "../../../../../../../../../config/navigation";
import { ClinicalSourcePage } from "../../../../../../../../../features/clinical/clinical-source-page";
export default async function Page({
  params,
}: {
  params: Promise<{
    consultation: string;
    assessment: string;
    version: string;
  }>;
}) {
  const input = await params;
  return (
    <ClinicalSourcePage
      consultation={input.consultation}
      record={input.assessment}
      kind="assessment"
      version={input.version}
    />
  );
}
export const metadata = {
  title: pageRegistry.browserTitle("clinical.assessmentVersion"),
};
