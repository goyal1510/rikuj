"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { RefundSourceLinks } from "../finance/refund-source-links";
import {
  collectionStore,
  collectionContext,
} from "../finance/collection-repository";
import { billDraftStore } from "../finance/bill-repository";
import { estimateStore } from "../finance/estimate-repository";
import { chargeStore } from "../finance/charge-repository";
import { FormSection } from "@rikuj/ui/form-layout";
import { EmptyState } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
import { hospitalStore } from "../hospital/local-repository";
import { financeStore } from "../finance/local-repository";
import { FinancialSummary } from "../finance/hospital-finance-panel";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { PatientPage } from "./patient-page";
import { hospitalRequestLabel } from "../hospital/presentation";
import { useWorkspace } from "../workspace/workspace-provider";
export function PatientAccount({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const hospital = hospitalStore.useValue();
  const finance = financeStore.useValue();
  const collections = collectionStore
    .useValue()
    .collections.filter(
      (row) => row.patientId === publicId && inLocalScope(row, context),
    );
  const bills = billDraftStore
    .useValue()
    .bills.filter(
      (row) => row.patientId === publicId && inLocalScope(row, context),
    );
  const estimates = estimateStore
    .useValue()
    .estimates.filter(
      (row) => row.patientId === publicId && inLocalScope(row, context),
    );
  const charges = chargeStore
    .useValue()
    .charges.filter(
      (row) => row.patientId === publicId && inLocalScope(row, context),
    );
  const cases = hospital.cases.filter(
    (row) => row.patientId === publicId && inLocalScope(row, context),
  );
  const records = finance.records.filter(
    (row) =>
      inLocalScope(row, context) &&
      cases.some((stay) => stay.publicId === row.caseId),
  );
  return (
    <PatientPage
      publicId={publicId}
      pageKey="patient.account"
      actions={
        pageRegistry.isVisible(
          "finance.collectionForPatient",
          w.displayContext,
        ) && (
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={pageRegistry.build("finance.collectionForPatient", {
                patient: publicId,
              })}
            >
              <ActionIcon intent="record" />
              Record Collection
            </WorkspaceLink>
          </Button>
        )
      }
    >
      <RefundSourceLinks patientId={publicId} />
      {!!estimates.length && (
        <FormSection title="Estimate Drafts">
          {estimates.map((row) => (
            <WorkspaceLink
              key={row.publicId}
              className="flex flex-wrap justify-between gap-3 rounded-md border p-4 text-sm hover:bg-accent"
              href={pageRegistry.build("finance.estimate", {
                estimate: row.publicId,
              })}
            >
              <span className="font-medium">
                {row.versions.at(-1)!.data.title}
              </span>
              <span>Version {row.versions.at(-1)!.version}</span>
            </WorkspaceLink>
          ))}
        </FormSection>
      )}
      {!!charges.length && (
        <FormSection title="Charges For Review">
          {charges.map((row) => (
            <WorkspaceLink
              key={row.publicId}
              className="flex flex-wrap justify-between gap-3 rounded-md border p-4 text-sm hover:bg-accent"
              href={pageRegistry.build("finance.charge", {
                charge: row.publicId,
              })}
            >
              <span className="font-medium">
                {row.versions.at(-1)!.data.description}
              </span>
              <span>Version {row.versions.at(-1)!.version}</span>
            </WorkspaceLink>
          ))}
        </FormSection>
      )}
      {!!bills.length && (
        <FormSection title="Bill Review Drafts">
          {bills.map((row) => (
            <WorkspaceLink
              key={row.publicId}
              className="flex flex-wrap justify-between gap-3 rounded-md border p-4 text-sm hover:bg-accent"
              href={pageRegistry.build("finance.bill", { bill: row.publicId })}
            >
              <span className="font-medium">
                {row.versions.at(-1)!.data.title}
              </span>
              <span>
                {row.versions.at(-1)!.frozen ? "Frozen For Review" : "Draft"}
              </span>
            </WorkspaceLink>
          ))}
        </FormSection>
      )}
      {!!collections.length && (
        <FormSection title="Collection Reports">
          {collections.map((row) => (
            <WorkspaceLink
              key={row.publicId}
              className="flex flex-wrap justify-between gap-3 rounded-md border p-4 text-sm hover:bg-accent"
              href={pageRegistry.build("finance.collection", {
                collection: row.publicId,
              })}
            >
              <span className="font-medium">
                {row.reportedAmount} {row.currency} Reported
              </span>
              <span>{collectionContext(row)}</span>
            </WorkspaceLink>
          ))}
        </FormSection>
      )}
      {records.length ? (
        records.map((record) => (
          <FormSection key={record.billId} title="Financial Summary">
            <WorkspaceLink
              className="text-sm text-primary hover:underline"
              href={pageRegistry.build("hospital.detail", {
                stay: record.caseId,
              })}
            >
              {hospitalRequestLabel(
                cases.find((stay) => stay.publicId === record.caseId)!,
                w.facility.timezone,
              )}
            </WorkspaceLink>
            <FinancialSummary record={record} />
          </FormSection>
        ))
      ) : (
        <EmptyState title="No Posted Financial Records Available" />
      )}
    </PatientPage>
  );
}
