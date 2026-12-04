"use client";
import { useState } from "react";
import { FormSection, FormField } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { StatusBadge } from "@rikuj/ui/chips";
import { inLocalScope } from "../local/action-context";
import { pharmacyStore, medicationRepository } from "./local-repository";
import { useWorkspace } from "../workspace/workspace-provider";
export function MedicationPanel({ caseId }: { caseId: string }) {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const record = pharmacyStore
    .useValue()
    .records.find(
      (item) => item.caseId === caseId && inLocalScope(item, context),
    );
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const run = (fn: () => void) => {
    try {
      fn();
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable To Update Medication Record",
      );
    }
  };
  return (
    <FormSection title="Medicines">
      {error && <ErrorState title={error} />}{" "}
      {record ? (
        <div className="grid gap-3">
          <p className="text-sm whitespace-pre-wrap">{record.orderText}</p>
          <div className="flex flex-wrap gap-2">
            <StatusBadge>Order Recorded</StatusBadge>
            <StatusBadge tone={record.supply ? "success" : "neutral"}>
              {record.supply ? "Supply Recorded" : "Supply Not Recorded"}
            </StatusBadge>
            <StatusBadge tone={record.administration ? "success" : "neutral"}>
              {record.administration
                ? "Administration Recorded"
                : "Administration Not Recorded"}
            </StatusBadge>
          </div>
          {w.profile.id === "administrator" && !record.supply && (
            <Button
              className="w-fit"
              variant="outline"
              onClick={() =>
                run(() => medicationRepository.supply(caseId, context))
              }
            >
              Record Supply Receipt
            </Button>
          )}
          {w.profile.id === "nurse" && !record.administration && (
            <Button
              className="w-fit"
              variant="outline"
              onClick={() =>
                run(() => medicationRepository.administer(caseId, context))
              }
            >
              Record Administration
            </Button>
          )}
        </div>
      ) : (
        <>
          <EmptyState title="No Medicine Order Recorded" />
          {w.profile.id === "doctor" && (
            <>
              <FormField name="orderText" label="Supplied Order Text">
                {(props) => (
                  <Input
                    {...props}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                )}
              </FormField>
              <Button
                className="w-fit"
                variant="outline"
                onClick={() =>
                  run(() => medicationRepository.order(caseId, text, context))
                }
              >
                Record Medicine Order
              </Button>
            </>
          )}
        </>
      )}
    </FormSection>
  );
}
