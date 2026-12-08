"use client";
import { useState } from "react";
import { Button } from "@rikuj/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@rikuj/ui/sheet";
import { FormSelection } from "@rikuj/ui/form-selection";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Textarea } from "@rikuj/ui/textarea";
import { Input } from "@rikuj/ui/input";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore, patientRepository } from "../patients/local-repository";
import { laboratoryStore } from "../laboratory/local-repository";
import { labReportStore } from "../laboratory/report-repository";
import { laboratoryReceiptSources } from "./laboratory-receipt-source";
import { imagingStore } from "../imaging/local-repository";
import { imagingReceiptSources } from "./imaging-receipt-source";
import { diagnosticsRepository } from "./local-repository";

export function ReportReceipt({
  requestId,
  patientId,
  itemId,
  itemLabel,
}: {
  requestId: string;
  patientId: string;
  itemId: string;
  itemLabel: string;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  patientStore.useValue();
  const laboratory = laboratoryStore.useValue(),
    reports = labReportStore.useValue();
  const imaging = imagingStore.useValue();
  const imageChoices = imagingReceiptSources(
    patientId,
    imaging.requests,
    imaging.studies,
    imaging.reports,
    context,
  );
  const patient = patientRepository.get(context, patientId);
  const choices = laboratoryReceiptSources(
    patientId,
    laboratory.requests,
    reports.reports,
    context,
  );
  const [open, setOpen] = useState(false),
    [selected, setSelected] = useState("");
  const [basis, setBasis] = useState(""),
    [error, setError] = useState("");
  const [sourceKind, setSourceKind] = useState("reference");
  const [reference, setReference] = useState("");
  const dirty = Boolean(selected || basis.trim() || reference.trim());
  const clear = useUnsavedChanges(open && dirty);
  const choice = choices.find((row) => row.value === selected);
  const imageChoice = imageChoices.find((row) => row.value === selected);
  function close() {
    clear();
    setSelected("");
    setBasis("");
    setReference("");
    setSourceKind("reference");
    setError("");
    setOpen(false);
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) setOpen(true);
        else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          Record Report Receipt
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Record Report Receipt</SheetTitle>
        </SheetHeader>
        <form
          className="grid min-w-0 gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              if (sourceKind === "reference") {
                diagnosticsRepository.receive(
                  requestId,
                  itemId,
                  reference,
                  context,
                );
                close();
                return;
              }
              if (sourceKind === "imaging") {
                if (!imageChoice)
                  throw new Error("Select The Imaging Report Artifact");
                diagnosticsRepository.receiveImaging(
                  requestId,
                  itemId,
                  imageChoice.report.publicId,
                  basis,
                  context,
                );
                close();
                return;
              }
              if (!choice)
                throw new Error("Select The Laboratory Report Version");
              diagnosticsRepository.receiveLaboratory(
                requestId,
                itemId,
                choice.reportId,
                choice.version.version,
                basis,
                context,
              );
              close();
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Unable To Record Report Receipt",
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <RecordFieldList
            fields={[
              {
                key: "patient",
                label: "Patient",
                value: patient
                  ? patientDisplayName(patient)
                  : "Patient Unavailable",
              },
              { key: "item", label: "Investigation Item", value: itemLabel },
            ]}
          />
          <FormSelection
            name="reportReceiptSource"
            label="Report Source"
            value={sourceKind}
            options={[
              { value: "reference", label: "Manual Source Reference" },
              { value: "laboratory", label: "Local Laboratory Report" },
              { value: "imaging", label: "Local Imaging Report" },
            ]}
            onValueChange={(value) => {
              setSourceKind(value);
              setSelected("");
              setError("");
            }}
          />
          {sourceKind !== "reference" ? (
            <>
              {(sourceKind === "laboratory"
                ? !choices.length
                : !imageChoices.length) && (
                <EmptyState
                  title={
                    sourceKind === "laboratory"
                      ? "No Issued Laboratory Report Versions Available"
                      : "No Imaging Report Artifacts Available"
                  }
                />
              )}
              <FormSelection
                name="laboratoryReport"
                label={
                  sourceKind === "laboratory"
                    ? "Laboratory Report Version"
                    : "Imaging Report Artifact"
                }
                value={selected}
                options={
                  sourceKind === "imaging"
                    ? imageChoices.map((row) => ({
                        value: row.value,
                        label:
                          row.report.title +
                          " · " +
                          row.report.sourceVersionText +
                          " · " +
                          row.report.sourceIssuer,
                      }))
                    : choices.map((row) => ({
                        value: row.value,
                        label:
                          row.version.title +
                          " · Version " +
                          row.version.version +
                          " · " +
                          (row.version.sourceReportReference ||
                            formatInstant(
                              row.version.recordedAt,
                              w.facility.timezone,
                            )),
                      }))
                }
                onValueChange={(value) => {
                  setSelected(value);
                  setError("");
                }}
              />
              {(sourceKind === "imaging" ? imageChoice : choice) && (
                <RecordFieldList
                  fields={[
                    {
                      key: "author",
                      label: "Report Author As Supplied",
                      value:
                        sourceKind === "imaging"
                          ? imageChoice?.report.sourceAuthor
                          : choice?.version.sourceAuthor,
                    },
                    {
                      key: "context",
                      label: "Report Source Context",
                      value:
                        sourceKind === "imaging"
                          ? imageChoice?.report.sourceIssueContext
                          : choice?.version.sourceContext,
                    },
                  ].filter((field) => field.value !== undefined)}
                />
              )}
              <FormField
                name="associationBasis"
                label="Report And Investigation Association Basis"
              >
                {(props) => (
                  <Textarea
                    {...props}
                    value={basis}
                    maxLength={5000}
                    onChange={(e) => {
                      setBasis(e.target.value);
                      setError("");
                    }}
                  />
                )}
              </FormField>
            </>
          ) : (
            <FormField
              name="reportSourceReference"
              label="Report Source Reference"
            >
              {(props) => (
                <Input
                  {...props}
                  value={reference}
                  onChange={(event) => {
                    setReference(event.target.value);
                    setError("");
                  }}
                />
              )}
            </FormField>
          )}
          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (!dirty || w.canNavigate()) close();
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                (sourceKind === "laboratory" && !choices.length) ||
                (sourceKind === "imaging" && !imageChoices.length)
              }
            >
              Record Report Receipt
            </Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
