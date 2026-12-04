"use client";
import { useState } from "react";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import {
  financeStore,
  hasSuppliedFinancialSource,
  financePosition,
  recordFinancialExample,
  formatINR,
  type FinancialExample,
} from "./local-repository";
export function HospitalFinancePanel({ caseId }: { caseId: string }) {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const record = financeStore
    .useValue()
    .records.find(
      (item) => item.caseId === caseId && inLocalScope(item, context),
    );
  const [error, setError] = useState("");
  if (!w.displayContext.capabilities.has("care.billing.bills.search"))
    return null;

  return (
    <FormSection title="Bill And Collections">
      {error && <ErrorState title={error} />}{" "}
      {record ? (
        <>
          <FinancialSummary record={record} />
        </>
      ) : (
        <>
          <EmptyState title="No Financial Summary Recorded" />
          {hasSuppliedFinancialSource(caseId, context) && (
            <Button
              className="w-fit"
              variant="outline"
              onClick={() => {
                try {
                  recordFinancialExample(caseId, context);
                  setError("");
                } catch (e) {
                  setError(
                    e instanceof Error ? e.message : "Unable To Record Summary",
                  );
                }
              }}
            >
              Load Supplied Financial Summary
            </Button>
          )}
        </>
      )}
    </FormSection>
  );
}

export function FinancialSummary({ record }: { record: FinancialExample }) {
  const position = financePosition(record);
  return (
    <>
      {" "}
      <p className="text-sm font-medium">Bill Summary</p>
      <dl className="grid gap-4 text-sm sm:grid-cols-2">
        {[
          ["Bill Total", record.billMinor],
          ["Patient Responsibility", record.patientMinor],
          ["Employer Responsibility", record.employerMinor],
          ["Collection Received", record.collectionMinor],
          ["Applied To Patient Portion", record.appliedMinor],
          ["Confirmed Refund", record.refundMinor],
          ["Patient Balance", position.patientRemaining],
          ["Employer Receivable", position.employerRemaining],
          ["Unapplied Balance", position.unapplied],
        ].map(([label, amount]) => (
          <div key={String(label)}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-medium">{formatINR(Number(amount))}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
