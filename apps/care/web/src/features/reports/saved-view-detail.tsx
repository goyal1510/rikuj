"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import {
  savedReportKindLabels,
  type SavedReportVersion,
} from "@rikuj/care-contracts/saved-report-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { savedReportStore, savedReportsFor } from "./saved-view-repository";
import { savedReportHref, savedReportSelectionText } from "./saved-view-link";
import { SaveReportViewButton } from "./saved-view-form";
export function SavedReportViewDetail({
  publicId,
  section = "selection",
  version,
}: {
  publicId: string;
  section?: "selection" | "history";
  version?: number;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = savedReportStore.useValue();
  const row = savedReportsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  if (!row || !selected)
    return <UnavailablePage title="Saved Report Selection Not Available" />;
  const recorded = (v: SavedReportVersion) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Account Reference Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={selected.name}
        reference={publicId}
        actions={
          <>
            {version === undefined && (
              <SaveReportViewButton
                selection={selected.selection}
                existing={row}
              />
            )}
            {!selected.archived && !row.versions.at(-1)!.archived && (
              <Button asChild variant="outline">
                <WorkspaceLink href={savedReportHref(selected.selection)}>
                  <ActionIcon intent="open" />
                  Open Report With Selection
                </WorkspaceLink>
              </Button>
            )}
          </>
        }
      />
      {version !== undefined && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("management.savedDetail", {
                view: publicId,
              })}
            >
              Current Saved Selection
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {(section === "selection" || version !== undefined) && (
        <FormSection title="Saved Selection Information">
          <RecordFieldList
            fields={[
              { key: "name", label: "Saved View Name", value: selected.name },
              {
                key: "version",
                label: "Selection Version",
                value: selected.version,
              },
              {
                key: "report",
                label: "Report",
                value: savedReportKindLabels[selected.selection.kind],
              },
              {
                key: "filters",
                label: "Saved Filters",
                value: savedReportSelectionText(selected.selection),
              },
              {
                key: "state",
                label: "View State",
                value: (
                  <StatusBadge tone="neutral">
                    {selected.archived ? "Archived" : "Active"}
                  </StatusBadge>
                ),
              },
              { key: "recorded", label: "Recorded", value: recorded(selected) },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Personal Selection Versions">
          <RecordVersionList
            showReason={false}
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("management.savedVersion", {
                    view: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.name} · ${v.archived ? "Archived" : "Active"} · ${savedReportSelectionText(v.selection)}`,
              recorded: recorded(v),
              reason: "Not Recorded",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
