"use client";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { useLocalActionContext } from "../local/use-action-context";
import { ConversationList } from "../coordination/conversation-list";
import {
  conversationStore,
  canReadConversation,
} from "../coordination/local-repository";
import { pageRegistry } from "../../config/navigation";
import { usePersonalTasks } from "./personal-task-list";
const helper = createColumnHelper<
  DataTableFeatures,
  ReturnType<typeof usePersonalTasks>[number]
>();
export function MyWork() {
  const context = useLocalActionContext();
  const tasks = usePersonalTasks({ includeRequests: false });
  const conversations = conversationStore.useValue();
  const requests = conversations.conversations.filter(
    (row) =>
      canReadConversation(row, context) &&
      row.ownerId === context.actorId &&
      row.state === "open",
  );
  const { view, onViewChange } = useScopedTableView(
    "start.work.tasks",
    ["patientName", "workLabel", "area", "action"],
    ["area"],
  );
  const columns = helper.columns([
    helper.accessor("patientName", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={row.original.href}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("workLabel", { header: "Next Work" }),
    helper.accessor("area", { header: "Area", enableGrouping: true }),
    helper.accessor("action", {
      header: "Action",
      enableSorting: false,
      cell: ({ row, getValue }) => (
        <Button variant="outline" size="sm" asChild>
          <WorkspaceLink href={row.original.href}>{getValue()}</WorkspaceLink>
        </Button>
      ),
    }),
  ]);
  const [selected, setSelected] = useState<string>();
  const tab =
    selected ?? (tasks.length ? "work" : requests.length ? "requests" : "work");
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("start.work").title} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <MetricCard label="Pending Tasks" value={tasks.length} labelRows={2} />
        <MetricCard
          label="Follow-Up Work"
          value={tasks.filter((row) => row.area === "Follow-Up").length}
          labelRows={2}
        />
        <MetricCard
          label="Open Requests"
          value={requests.length}
          labelRows={2}
        />
        <MetricCard
          label="Home-Service Work"
          value={
            tasks.filter((row) =>
              ["Home Services", "Home-Service Handovers"].includes(row.area),
            ).length
          }
          labelRows={2}
        />
      </div>
      <Tabs value={tab} onValueChange={setSelected}>
        <TabsList>
          <TabsTrigger value="work">Work ({tasks.length})</TabsTrigger>
          <TabsTrigger value="requests">
            Requests ({requests.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="work" className="mt-5">
          <DataTable
            columns={columns}
            data={tasks}
            getRowId={(row) => row.id}
            rowLabel={(row) => `${row.patientName} · ${row.workLabel}`}
            view={view}
            onViewChange={onViewChange}
            labels={{
              patientName: "Patient",
              workLabel: "Next Work",
              area: "Area",
              action: "Action",
            }}
          />
        </TabsContent>
        <TabsContent value="requests" className="mt-5">
          <ConversationList assignedOnly embedded />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
