"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import {
  inboxRepository,
  inboxSourceHref,
  inboxKindLabels,
  type InboxRow,
} from "./inbox-repository";
import { useInbox } from "./use-inbox";
const helper = createColumnHelper<DataTableFeatures, InboxRow>();
export function InboxPage() {
  const context = useLocalActionContext();
  const w = useWorkspace();
  const all = useInbox();
  const [tab, setTab] = useState("unread");
  const rows = tab === "unread" ? all.filter((row) => !row.read) : all;
  const columns = helper.columns([
    helper.accessor("subject", {
      header: "Subject",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={inboxSourceHref(row.original)}
          onNavigate={() =>
            inboxRepository.setRead(row.original.id, true, context)
          }
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor(
      (row) =>
        profiles.find((profile) => profile.id === row.fromId)?.name ??
        "Sending Account Unavailable",
      { id: "from", header: "From" },
    ),
    helper.accessor("kind", {
      header: "Update",
      cell: ({ getValue }) => inboxKindLabels[getValue()],
      enableGrouping: true,
    }),
    helper.accessor("at", {
      header: "Received At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor("read", {
      header: "Read State",
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "neutral" : "warning"}>
          {getValue() ? "Read" : "Unread"}
        </StatusBadge>
      ),
    }),
    helper.display({
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            inboxRepository.setRead(
              row.original.id,
              !row.original.read,
              context,
            )
          }
        >
          {row.original.read ? "Mark Unread" : "Mark Read"}
        </Button>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "personal.inbox",
    ["subject", "patientName", "from", "kind", "at", "read", "action"],
    ["kind"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("personal.inbox").title}
        actions={
          <Button
            variant="outline"
            disabled={!all.some((row) => !row.read)}
            onClick={() => inboxRepository.markAllRead(context)}
          >
            <ActionIcon intent="markRead" />
            Mark All Read
          </Button>
        }
      />
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="unread">
            Unread ({all.filter((row) => !row.read).length})
          </TabsTrigger>
          <TabsTrigger value="all">All Updates</TabsTrigger>
        </TabsList>
        <TabsContent value={tab}>
          <DataTable
            columns={columns}
            data={rows}
            getRowId={(row) => row.id}
            rowLabel={(row) =>
              `${row.subject} · ${row.patientName} · ${inboxKindLabels[row.kind]} · ${formatInstant(row.at, w.facility.timezone)}`
            }
            labels={{
              patientName: "Patient",
              subject: "Subject",
              from: "From",
              kind: "Update",
              at: "Received At",
              read: "Read State",
              action: "Actions",
            }}
            view={view}
            onViewChange={onViewChange}
            empty="No Updates In This View"
          />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
