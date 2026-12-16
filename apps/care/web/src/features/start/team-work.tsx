"use client";
import { useState } from "react";
import { followUpStateLabels } from "@rikuj/care-contracts/follow-up-view";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { HomeWorkQueue } from "../home-services/work-queue";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { FormSelection } from "@rikuj/ui/form-selection";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { useWorkReportSources } from "../reports/report-sources";
import { buildWorkReportRows } from "../reports/work-projection";
import { WorkItemsTable } from "./work-items-table";
import {
  initialTeamWorkFilters,
  filterTeamWork,
  teamWorkCounts,
  type TeamWorkFilters,
} from "./team-work-projection";

export function TeamWork() {
  const w = useWorkspace();
  if (!pageRegistry.isVisible("start.team", w.displayContext))
    return <UnavailablePage title="Team Work Is Not Available" />;
  return <TeamWorkBody key={w.scopeKey} />;
}

function TeamWorkBody() {
  const w = useWorkspace();
  const homeVisible = pageRegistry.isVisible("home.pending", w.displayContext);
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("start.team").title} />
      {homeVisible ? (
        <Tabs defaultValue="coordination">
          <TabsList>
            <TabsTrigger value="coordination">Coordination</TabsTrigger>
            <TabsTrigger value="home">Home Services</TabsTrigger>
          </TabsList>
          <TabsContent value="coordination">
            <CoordinationTeamWork />
          </TabsContent>
          <TabsContent value="home">
            <HomeWorkQueue />
          </TabsContent>
        </Tabs>
      ) : (
        <CoordinationTeamWork />
      )}
    </PageLayout>
  );
}
function CoordinationTeamWork() {
  const { context, sources } = useWorkReportSources();
  const [filters, setFilters] = useState(initialTeamWorkFilters);
  const [draft, setDraft] = useState(initialTeamWorkFilters);
  const { rows: readable } = buildWorkReportRows(context, sources);
  const rows = filterTeamWork(readable, filters);
  const counts = teamWorkCounts(rows);
  // Show only owners represented in readable records, not a wider personnel list.
  const owners = [...new Set(readable.map((row) => row.ownerId))].map((id) => ({
    value: id,
    label:
      profiles.find((profile) => profile.id === id)?.name ??
      "Recorded Owner Unavailable",
  }));
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <MetricCard label="Work Records" value={counts.records} labelRows={2} />
        <MetricCard
          label="Awaiting Acceptance"
          value={counts.proposed}
          labelRows={2}
        />
        <MetricCard
          label="In Progress"
          value={counts.inProgress}
          labelRows={2}
        />
        <MetricCard
          label="Pending Handovers"
          value={counts.pendingHandovers}
          labelRows={2}
        />
      </div>
      <WorkItemsTable
        rows={rows}
        viewKey="start.team"
        revisionLabel="Revision"
        filterActions={{
          activeCount:
            Number(filters.owner !== "all") +
            Number(filters.kind !== "all") +
            Number(filters.state !== "active"),
          onOpen: () => setDraft(filters),
          onClear: () => setDraft(initialTeamWorkFilters),
          onApply: () => setFilters(draft),
        }}
        onResetFilters={() => {
          setFilters(initialTeamWorkFilters);
          setDraft(initialTeamWorkFilters);
        }}
        filters={
          <>
            <FormSelection
              name="teamOwner"
              label="Owner"
              value={draft.owner}
              options={[{ value: "all", label: "All Owners" }, ...owners]}
              onValueChange={(owner) => setDraft({ ...draft, owner })}
            />
            <FormSelection
              name="teamKind"
              label="Work Type"
              value={draft.kind}
              options={[
                { value: "all", label: "All Work Types" },
                { value: "followup", label: "Follow-Up" },
                { value: "conversation", label: "Request Conversation" },
              ]}
              onValueChange={(kind) =>
                setDraft({ ...draft, kind: kind as TeamWorkFilters["kind"] })
              }
            />
            <FormSelection
              name="teamState"
              label="Status"
              value={draft.state}
              options={[
                { value: "active", label: "Active Work" },
                { value: "all", label: "All Statuses" },
                { value: "handover_pending", label: "Pending Handovers" },
                ...Object.entries(followUpStateLabels).map(
                  ([value, label]) => ({ value, label }),
                ),
                { value: "open", label: "Open Request" },
                { value: "closed", label: "Closed Request" },
              ]}
              onValueChange={(state) => setDraft({ ...draft, state })}
            />
          </>
        }
      />
    </div>
  );
}
