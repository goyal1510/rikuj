"use client";
import { useState } from "react";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { hospitalRepository } from "./local-repository";
import { SummaryEditor } from "./summary-editor";
export function HospitalDischargePanel({
  record,
}: {
  record: HospitalCaseView;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    publicId = record.publicId,
    doctor = w.profile.id === "doctor",
    admin = w.profile.id === "administrator",
    active = Boolean(record.admission && !record.departure);
  const [error, setError] = useState("");
  const run = (action: () => void) => {
    try {
      action();
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable To Update Discharge");
    }
  };
  return (
    <div className="grid gap-5">
      {error && <ErrorState title={error} />}
      <FormSection title="Clinical Discharge Decision">
        {record.decision ? (
          <StatusBadge tone="success">Decision Recorded</StatusBadge>
        ) : doctor && active ? (
          <Button
            className="w-fit"
            onClick={() =>
              run(() => {
                hospitalRepository.decideDischarge(publicId, context);
              })
            }
          >
            Record Discharge Decision
          </Button>
        ) : (
          <StatusBadge tone="neutral">Decision Not Recorded</StatusBadge>
        )}
      </FormSection>
      {record.decision && <SummaryEditor key={publicId} record={record} />}
      <FormSection title="Physical Departure">
        {record.departure ? (
          <StatusBadge>Departure Recorded</StatusBadge>
        ) : admin && record.admission ? (
          <Button
            className="w-fit"
            variant="outline"
            onClick={() =>
              run(() => {
                hospitalRepository.depart(publicId, context);
              })
            }
          >
            Record Physical Departure
          </Button>
        ) : (
          <StatusBadge>Departure Not Recorded</StatusBadge>
        )}
      </FormSection>
    </div>
  );
}
