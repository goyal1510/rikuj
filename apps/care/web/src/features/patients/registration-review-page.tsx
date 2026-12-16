"use client";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "./local-repository";
import { referenceStore } from "./reference-repository";
import {
  registrationReviewItems,
  registrationReviewStore,
  recordRegistrationReview,
  type RegistrationReviewItem,
} from "./registration-review-repository";
type ReviewRow = RegistrationReviewItem & { reviewState: string };
const helper = createColumnHelper<DataTableFeatures, ReviewRow>();
export function RegistrationReviewPage() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  patientStore.useValue();
  referenceStore.useValue();
  const reviews = registrationReviewStore.useValue();
  const [selected, setSelected] = useState<RegistrationReviewItem>();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [reviewFilter, setReviewFilter] = useState("all");
  const rows = registrationReviewItems(context).map((row) => ({
    ...row,
    reviewState: reviews.notes.some(
      (note) =>
        note.itemId === row.id &&
        note.basis === row.basis &&
        inLocalScope(note, context),
    )
      ? "Review Note Recorded"
      : "Needs Review",
  }));
  const columns = helper.columns([
    helper.accessor("patientName", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("patient.detail", {
            patient: row.original.patientId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("source", { header: "Source" }),
    helper.accessor("reason", { header: "Review Reason" }),
    helper.accessor("reviewState", {
      header: "Review",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={getValue() === "Needs Review" ? "warning" : "neutral"}
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.display({
      id: "action",
      header: "",
      enableHiding: false,
      cell: ({ row }) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelected(row.original);
            setNote("");
            setError("");
          }}
        >
          Open Review
        </Button>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "patient.uncertainty",
    ["patientName", "source", "reason", "reviewState", "action"],
    ["reviewState"],
  );
  const close = () => {
    if (w.canNavigate()) {
      clearDirty();
      setDirty(false);
      setSelected(undefined);
      setError("");
    }
  };
  const notes = reviews.notes.filter(
    (row) => row.itemId === selected?.id && inLocalScope(row, context),
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("patient.uncertainty").title} />
      <div className="grid gap-3 sm:grid-cols-2">
        <MetricCard
          label="Needs Review"
          value={
            rows.filter((row) => row.reviewState === "Needs Review").length
          }
        />
        <MetricCard
          label="Review Notes Recorded"
          value={
            rows.filter((row) => row.reviewState === "Review Note Recorded")
              .length
          }
        />
      </div>
      <DataTable
        activeFilterCount={Number(reviewFilter !== "all")}
        onResetFilters={() => setReviewFilter("all")}
        filters={
          <div className="max-w-sm">
            <SelectionChip
              label="Registration Review"
              value={reviewFilter}
              options={[
                { value: "all", label: "All Review Items" },
                ...["Needs Review", "Review Note Recorded"].map((label) => ({
                  value: label,
                  label,
                })),
              ]}
              onValueChange={setReviewFilter}
            />
          </div>
        }
        columns={columns}
        data={rows.filter(
          (row) => reviewFilter === "all" || row.reviewState === reviewFilter,
        )}
        getRowId={(row) => row.id}
        rowLabel={(row) => `${row.patientName} ${row.source}`}
        labels={{
          patientName: "Patient",
          source: "Source",
          reason: "Review Reason",
          reviewState: "Review",
          action: "Action",
        }}
        view={view}
        onViewChange={onViewChange}
      />
      <Sheet
        open={Boolean(selected)}
        onOpenChange={(next) => {
          if (!next) close();
        }}
      >
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Registration Review</SheetTitle>
          </SheetHeader>
          {selected && (
            <div className="grid gap-5 p-5">
              <div>
                <p className="font-medium">{selected.patientName}</p>
                <p className="mt-1 text-sm">{selected.source}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                  {selected.reason}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.edit", {
                      patient: selected.patientId,
                    })}
                  >
                    Correct Particulars
                  </WorkspaceLink>
                </Button>
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.references", {
                      patient: selected.patientId,
                    })}
                  >
                    Source References
                  </WorkspaceLink>
                </Button>
              </div>
              <form
                noValidate
                className="grid gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  try {
                    recordRegistrationReview(
                      selected.id,
                      selected.basis,
                      note,
                      context,
                    );
                    clearDirty();
                    setDirty(false);
                    setNote("");
                    setError("");
                  } catch (e) {
                    setError(
                      e instanceof Error
                        ? e.message
                        : "Unable To Record Review",
                    );
                  }
                }}
              >
                {error && <ErrorState title={error} />}
                <FormField name="reviewNote" label="Review Note">
                  {(props) => (
                    <Textarea
                      {...props}
                      value={note}
                      onChange={(event) => {
                        setNote(event.target.value);
                        setDirty(true);
                      }}
                    />
                  )}
                </FormField>
                <FormActions>
                  <Button type="button" variant="outline" onClick={close}>
                    Close
                  </Button>
                  <Button type="submit">Record Review</Button>
                </FormActions>
              </form>
              <p className="text-sm text-muted-foreground">
                A Review Note Does Not Merge Records Or Change Their Particulars
              </p>
              {notes.length ? (
                <ol className="grid gap-3">
                  {notes
                    .slice()
                    .reverse()
                    .map((entry, index) => (
                      <li key={index} className="rounded-md border p-3">
                        <p className="whitespace-pre-wrap text-sm">
                          {entry.note}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {profiles.find(
                            (profile) => profile.id === entry.actorId,
                          )?.name ?? entry.actorId}{" "}
                          · {formatInstant(entry.at, w.facility.timezone)}
                        </p>
                      </li>
                    ))}
                </ol>
              ) : (
                <EmptyState title="No Review Notes Recorded" />
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </PageLayout>
  );
}
