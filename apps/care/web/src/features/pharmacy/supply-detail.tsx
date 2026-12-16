"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { fulfilmentStore, fulfilmentsFor } from "./fulfilment-repository";
import { supplyReturnStore } from "./return-repository";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { EmptyState } from "@rikuj/ui/page-state";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { supplyFields } from "@rikuj/care-contracts/dispensing-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore, patientRepository } from "../patients/local-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import { stockStore } from "../stock/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  supplyStore,
  supplyRepository,
  supplyInScope,
} from "./supply-repository";
export function SupplyDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "handover" | "stock" | "returns" | "fulfilment";
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = supplyStore.useValue();
  const returns = supplyReturnStore.useValue();
  const fulfilments = fulfilmentStore.useValue();
  const prescriptions = prescriptionStore.useValue();
  patientStore.useValue();
  const stock = stockStore.useValue();
  const row = state.supplies.find(
    (row) => row.publicId === publicId && supplyInScope(row, context),
  );
  const pageKey =
    section === "overview"
      ? "pharmacy.detail"
      : section === "handover"
        ? "pharmacy.supplyHandover"
        : section === "stock"
          ? "pharmacy.supplyStock"
          : section === "returns"
            ? "pharmacy.supplyReturns"
            : "pharmacy.supplyFulfilment";
  const [source, setSource] = useState("");
  const [timing, setTiming] = useState("");
  const [recipient, setRecipient] = useState("");
  const [evidence, setEvidence] = useState("");
  const [movementId, setMovementId] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState("");
  const clear = useUnsavedChanges(
    Boolean(source || timing || recipient || evidence || movementId),
  );
  const changed = () => setKey(crypto.randomUUID());
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Supply Not Available In This Workspace" />;
  const prescription = prescriptions.prescriptions.find(
    (record) =>
      record.publicId === row.prescriptionId &&
      record.organizationId === context.organizationId &&
      record.facilityId === context.facilityId,
  );
  const version = prescription?.versions.find(
    (version) => version.version === row.prescriptionVersion,
  );
  const line = version?.data.items.find((line) => line.lineId === row.lineId);
  const patient = patientRepository.get(context, row.patientId);
  const holding = stock.holdings.find(
    (record) =>
      record.publicId === row.holdingId &&
      record.organizationId === context.organizationId &&
      record.facilityId === context.facilityId,
  );
  const candidates = stock.movements.filter(
    (entry) =>
      entry.holdingId === row.holdingId &&
      entry.organizationId === context.organizationId &&
      entry.facilityId === context.facilityId &&
      entry.direction === "out" &&
      entry.unitText === row.unitText &&
      compareDecimalAmounts(entry.quantity, row.quantity) === 0 &&
      !stock.movements.some((other) => other.reversesId === entry.publicId) &&
      !state.supplies.some(
        (other) => other.handover?.stockMovementId === entry.publicId,
      ),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={row.publicId}
        title={pageRegistry.get(pageKey).title}
        secondaryActions={
          prescription &&
          version &&
          pageRegistry.isVisible(
            "clinical.prescriptionVersion",
            w.displayContext,
          ) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("clinical.prescriptionVersion", {
                  prescription: prescription.publicId,
                  version: String(row.prescriptionVersion),
                })}
              >
                <ActionIcon intent="open" />
                Issued Instruction · Version {row.prescriptionVersion}
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
        actions={
          row.handover &&
          pageRegistry.isVisible(
            "pharmacy.returnForSupply",
            w.displayContext,
          ) ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.returnForSupply", {
                  supply: row.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Return Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <FormSection title="Supply Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patient
                ? patientDisplayName(patient)
                : "Patient Not Available",
            },
            {
              key: "product",
              label: "Supplied Product",
              value: row.suppliedDescription,
            },
            {
              key: "state",
              label: "Recorded State",
              value: (
                <StatusBadge tone={row.handover ? "success" : "neutral"}>
                  {row.handover ? "Handover Recorded" : "Prepared"}
                </StatusBadge>
              ),
            },
            {
              key: "quantity",
              label: "Prepared Quantity",
              value: `${row.quantity} ${row.unitText}`,
            },
          ]}
        />
      </FormSection>
      {prescription &&
        (prescription.versions.filter((version) => version.issued).at(-1)
          ?.version ?? 0) > row.prescriptionVersion && (
          <p className="text-sm text-amber-800">
            A Newer Issued Instruction Is Available
          </p>
        )}
      {section === "fulfilment" && (
        <FormSection title="Collection And Delivery Work">
          {pageRegistry.isVisible(
            "pharmacy.fulfilmentForSupply",
            w.displayContext,
          ) && (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.fulfilmentForSupply", {
                  supply: row.publicId,
                })}
              >
                New Fulfilment Request
              </WorkspaceLink>
            </Button>
          )}
          {!fulfilmentsFor(fulfilments, context).some(
            (item) => item.supplyId === row.publicId,
          ) && <EmptyState title="No Collection Or Delivery Requests" />}
          <ul className="grid gap-2 text-sm">
            {fulfilmentsFor(fulfilments, context)
              .filter((item) => item.supplyId === row.publicId)
              .map((item) => (
                <li key={item.publicId}>
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("pharmacy.fulfilmentDetail", {
                      fulfilment: item.publicId,
                    })}
                  >
                    {item.title}
                  </WorkspaceLink>
                </li>
              ))}
          </ul>
        </FormSection>
      )}
      {section === "overview" && (
        <div className="grid gap-6">
          <FormSection title="Exact Issued Instruction">
            {version ? (
              <WorkspaceLink
                className="text-sm font-medium text-primary hover:underline"
                href={pageRegistry.build("clinical.prescriptionVersion", {
                  prescription: row.prescriptionId,
                  version: String(row.prescriptionVersion),
                })}
              >
                {pageRegistry.recordLabel("clinical.prescriptionVersion")} ·
                Version {row.prescriptionVersion}
              </WorkspaceLink>
            ) : (
              <p className="text-sm text-muted-foreground">
                Issued Instruction Not Currently Available
              </p>
            )}
            {line && (
              <div className="grid gap-2 text-sm">
                <p className="font-medium">{line.medicationText}</p>
                <p className="whitespace-pre-wrap">{line.directionsText}</p>
                {line.quantity && (
                  <p>
                    Prescribed: {line.quantity} {line.quantityUnit}
                  </p>
                )}
              </div>
            )}
          </FormSection>
          <FormSection title="Preparation Source">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {supplyFields
                .filter(
                  (field) =>
                    row[field.key] &&
                    !["suppliedDescription", "quantity", "unitText"].includes(
                      field.key,
                    ),
                )
                .map((field) => (
                  <div key={field.key}>
                    <dt className="text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">
                      {row[field.key]}
                    </dd>
                  </div>
                ))}
            </dl>
            <p className="text-xs text-muted-foreground">
              Recorded: {formatInstant(row.recordedAt, w.facility.timezone)}
            </p>
          </FormSection>
        </div>
      )}
      {section === "handover" && (
        <div>
          {row.handover ? (
            <FormSection title="Recorded Handover">
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                {[
                  ["Source Party", row.handover.sourceParty],
                  ["Source Handover Timing", row.handover.sourceTimingText],
                  ["Recipient Context", row.handover.recipientContext],
                  ["Handover Evidence", row.handover.evidence],
                  [
                    "Recorded At",
                    formatInstant(row.handover.recordedAt, w.facility.timezone),
                  ],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                  </div>
                ))}
              </dl>
            </FormSection>
          ) : w.displayContext.capabilities.has("care.dispense.confirm") ? (
            <form
              noValidate
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                try {
                  supplyRepository.handover(
                    publicId,
                    source,
                    timing,
                    recipient,
                    evidence,
                    movementId || undefined,
                    context,
                    key,
                  );
                  clear();
                  setSource("");
                  setTiming("");
                  setRecipient("");
                  setEvidence("");
                  setMovementId("");
                  setError("");
                } catch (e) {
                  setError(
                    e instanceof Error
                      ? e.message
                      : "Unable To Record Handover",
                  );
                }
              }}
            >
              <FormSection title="Record Source Handover">
                {error && <ErrorState title={error} />}
                <FormField name="handoverSource" label="Handover Source Party">
                  {(props) => (
                    <Input
                      {...props}
                      value={source}
                      onChange={(event) => {
                        setSource(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                <FormField name="handoverTiming" label="Source Handover Timing">
                  {(props) => (
                    <Input
                      {...props}
                      value={timing}
                      onChange={(event) => {
                        setTiming(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                <FormField
                  name="recipientContext"
                  label="Source Recipient Context"
                >
                  {(props) => (
                    <Textarea
                      {...props}
                      value={recipient}
                      onChange={(event) => {
                        setRecipient(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                <FormField name="handoverEvidence" label="Handover Evidence">
                  {(props) => (
                    <Textarea
                      {...props}
                      value={evidence}
                      onChange={(event) => {
                        setEvidence(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                {row.holdingId && (
                  <FormSelection
                    name="stockMovementId"
                    label="Existing Source Stock Movement"
                    value={movementId || "none"}
                    options={[
                      { value: "none", label: "Not Linked" },
                      ...candidates.map((entry) => ({
                        value: entry.publicId,
                        label: formatRecordedLabel(
                          `${entry.quantity} ${entry.unitText}`,
                          entry.recordedAt,
                          w.facility.timezone,
                        ),
                      })),
                    ]}
                    onValueChange={(id) => {
                      setMovementId(id === "none" ? "" : id);
                      changed();
                    }}
                  />
                )}
              </FormSection>
              <FormActions>
                <Button type="submit">Record Handover</Button>
              </FormActions>
            </form>
          ) : (
            <EmptyState title="Handover Recording Not Available" />
          )}
        </div>
      )}
      {section === "stock" && (
        <div>
          <FormSection title="Stock Association">
            {holding &&
            pageRegistry.isVisible("stock.batch", w.displayContext) ? (
              <WorkspaceLink
                className="text-sm font-medium text-primary hover:underline"
                href={pageRegistry.build("stock.batch", {
                  batch: holding.publicId,
                })}
              >
                {holding.productDescription} · {holding.locationText}
              </WorkspaceLink>
            ) : (
              <p className="text-sm text-muted-foreground">
                {row.holdingId
                  ? "Linked Stock Holding Not Currently Available"
                  : "No Stock Holding Linked"}
              </p>
            )}
            {row.handover?.stockMovementId && (
              <p className="text-sm">Linked Source Movement</p>
            )}
            {row.handover?.stockMovementId &&
              stock.movements.some(
                (entry) => entry.reversesId === row.handover!.stockMovementId,
              ) && (
                <p className="text-sm text-amber-800">
                  The Linked Stock Movement Has A Source Reversal
                </p>
              )}
          </FormSection>
        </div>
      )}
      {section === "returns" && row.handover && (
        <div>
          <FormSection title="Linked Return Records">
            {!returns.requests.some(
              (record) =>
                record.supplyId === row.publicId &&
                record.organizationId === row.organizationId &&
                record.facilityId === row.facilityId &&
                record.patientId === row.patientId,
            ) && <EmptyState title="No Return Requests" />}
            <div className="grid gap-3">
              {returns.requests
                .filter(
                  (record) =>
                    record.supplyId === row.publicId &&
                    record.organizationId === row.organizationId &&
                    record.facilityId === row.facilityId &&
                    record.patientId === row.patientId,
                )
                .map((record) => (
                  <WorkspaceLink
                    key={record.publicId}
                    className="text-sm font-medium text-primary hover:underline"
                    href={pageRegistry.build("pharmacy.returnDetail", {
                      return: record.publicId,
                    })}
                  >
                    {formatRecordedLabel(
                      `${record.requestedQuantity} ${record.requestedUnit} · ${record.receipt ? "Receipt Recorded" : "Request Recorded"}`,
                      record.recordedAt,
                      w.facility.timezone,
                    )}
                  </WorkspaceLink>
                ))}
            </div>
          </FormSection>
        </div>
      )}
      {section === "returns" && !row.handover && (
        <EmptyState title="Handover Not Recorded" />
      )}
    </PageLayout>
  );
}
