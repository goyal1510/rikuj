"use client";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { ConversationView } from "@rikuj/care-contracts/conversation-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { PatientPage } from "../patients/patient-page";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { conversationStore, canReadConversation } from "./local-repository";
import { ConversationFields } from "./conversation-fields";
const helper = createColumnHelper<DataTableFeatures, ConversationView>();
export function ConversationList({
  patientId,
  assignedOnly = false,
  embedded = false,
}: {
  patientId?: string;
  assignedOnly?: boolean;
  embedded?: boolean;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = conversationStore.useValue();
  const patients = patientStore.useValue();
  const [open, setOpen] = useState(false);
  const rows = state.conversations.filter(
    (row) =>
      canReadConversation(row, context) &&
      (!patientId || row.patientId === patientId) &&
      (!assignedOnly ||
        (row.ownerId === context.actorId && row.state === "open")),
  );
  const columns = helper.columns([
    helper.accessor("subject", {
      header: "Subject",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("records.request", {
            request: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId &&
              patient.facilityIds.includes(context.facilityId),
          ) ?? {},
        ),
      { id: "patient", header: "Patient" },
    ),
    helper.accessor("ownerId", {
      header: "Recipient",
      enableGrouping: true,
      cell: ({ getValue }) =>
        profiles.find((profile) => profile.id === getValue())?.name ??
        "Recipient Account Unavailable",
    }),
    helper.accessor("state", {
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "open" ? "warning" : "neutral"}>
          {getValue() === "open" ? "Open" : "Closed"}
        </StatusBadge>
      ),
    }),
    helper.accessor((row) => row.messages.at(-1)!.at, {
      id: "updated",
      header: "Last Activity",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const pageKey = assignedOnly ? "start.work" : "operations.requests";
  const { view, onViewChange } = useScopedTableView(
    patientId
      ? "patient.requests"
      : assignedOnly
        ? "start.work.requests"
        : pageKey,
    ["subject", "patient", "ownerId", "state", "updated"],
    ["state", "ownerId"],
  );
  const action = <Button onClick={() => setOpen(true)}>New Request</Button>;
  const content = (
    <>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.subject}
        labels={{
          publicId: "Reference",
          subject: "Subject",
          patient: "Patient",
          ownerId: "Recipient",
          state: "State",
          updated: "Last Activity",
        }}
        view={view}
        onViewChange={onViewChange}
      />
      <Sheet
        open={open}
        onOpenChange={(next) => {
          if (!next && w.canNavigate()) setOpen(false);
        }}
      >
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>New Request</SheetTitle>
          </SheetHeader>
          {open && (
            <ConversationFields
              patientId={patientId}
              onCancel={() => setOpen(false)}
            />
          )}
        </SheetContent>
      </Sheet>
    </>
  );
  if (embedded)
    return (
      <div className="grid gap-4">
        <div className="flex justify-end">{action}</div>
        {content}
      </div>
    );
  return patientId ? (
    <PatientPage
      publicId={patientId}
      pageKey="patient.requests"
      actions={action}
    >
      {content}
    </PatientPage>
  ) : (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get(pageKey).title} actions={action} />
      {content}
    </PageLayout>
  );
}
