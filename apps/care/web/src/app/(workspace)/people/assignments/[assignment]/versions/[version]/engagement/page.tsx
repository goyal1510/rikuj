import { AssignmentDetail } from "../../../../../../../../features/people/assignment-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
import { notFound } from "next/navigation";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export const metadata = {
  title: pageRegistry.browserTitle("people.assignmentVersionSource"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ assignment: string; version: string }>;
}) {
  const { assignment, version } = await params;
  const selected = recordVersionFromParameter(version);
  if (selected === undefined) notFound();
  return (
    <AssignmentDetail
      key={assignment}
      publicId={assignment}
      section="engagement"
      version={selected}
    />
  );
}
