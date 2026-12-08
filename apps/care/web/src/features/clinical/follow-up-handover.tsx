"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  pendingFollowUpHandover,
  followUpStateLabels,
  type FollowUpView,
  type FollowUpHandoverResult,
} from "@rikuj/care-contracts/follow-up-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { StatusBadge } from "@rikuj/ui/chips";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant } from "@rikuj/values/instant";
import { profiles, displayCapabilities } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { followUpHandoverRepository } from "./follow-up-handover-repository";

export function FollowUpHandover({ record }: { record: FollowUpView }) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    router = useRouter();
  const pending = pendingFollowUpHandover(record);
  const [basis, setBasis] = useState(record.revision);
  const [proposalBasis, setProposalBasis] = useState(pending?.number);
  const [receiverId, setReceiver] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const clearDirty = useUnsavedChanges(Boolean(receiverId || reason));
  const lead = w.displayContext.capabilities.has("care.task.assign");
  const canPropose =
    lead && !pending && !["resolved", "cancelled"].includes(record.state);
  const canRespond = pending?.receiverId === context.actorId;
  const canWithdraw = lead && pending?.proposedBy === context.actorId;
  const changed = pending && record.revision !== pending.proposedRevision;
  const name = (id: string) =>
    profiles.find((profile) => profile.id === id)?.name ??
    "Account Unavailable";
  const save = (action: () => FollowUpHandoverResult) => {
    try {
      const result = action();
      clearDirty();
      setReceiver("");
      setReason("");
      router.replace(
        result.outcome === "declined"
          ? pageRegistry.build("start.work")
          : pageRegistry.build("clinical.followUpHistory", {
              followup: record.publicId,
            }),
      );
    } catch (e) {
      setError(validationMessage(e, "Unable To Record Handover"));
    }
  };
  return (
    <div className="grid gap-5">
      <FormSection title="Ownership">
        <RecordFieldList
          fields={[
            {
              key: "owner",
              label: "Current Owner",
              value: name(record.ownerId),
            },
            {
              key: "state",
              label: "Current Work State",
              value: followUpStateLabels[record.state],
            },
            ...(pending
              ? [
                  {
                    key: "receiver",
                    label: "Proposed Receiver",
                    value: name(pending.receiverId),
                  },
                  {
                    key: "basis",
                    label: "Handover Basis",
                    value: `${name(pending.fromOwnerId)} · ${followUpStateLabels[pending.fromState]}`,
                  },
                  {
                    key: "reason",
                    label: "Handover Reason",
                    value: pending.reason,
                  },
                  {
                    key: "at",
                    label: "Proposed",
                    value: `${formatInstant(pending.proposedAt, w.facility.timezone)} · ${name(pending.proposedBy)}`,
                  },
                ]
              : []),
          ]}
        />
        {pending && (
          <StatusBadge tone="warning">
            {changed ? "Review Needed" : "Pending Acceptance"}
          </StatusBadge>
        )}
        {changed && (
          <p role="status" className="text-sm">
            Work Changed Since This Handover. The Lead Must Propose Again Before
            Acceptance.
          </p>
        )}
      </FormSection>
      {(canPropose || canRespond || canWithdraw) && (
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canPropose)
              save(() =>
                followUpHandoverRepository.propose(
                  record.publicId,
                  basis,
                  { receiverId, reason },
                  context,
                  key,
                ),
              );
          }}
        >
          {error && <ErrorState title={error} />}
          {basis !== record.revision && (
            <div className="flex flex-wrap items-center gap-3">
              <p role="status" className="text-sm">
                Work Changed. Review The Current Context Before Saving.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setBasis(record.revision);
                  setProposalBasis(pending?.number);
                  setError("");
                }}
              >
                Use Current Revision
              </Button>
            </div>
          )}
          {canPropose && (
            <FormSelection
              name="handoverReceiver"
              label="Intended Receiver"
              value={receiverId}
              options={profiles
                .filter(
                  (profile) =>
                    profile.id !== record.ownerId &&
                    (profile.facilities as readonly string[]).includes(
                      context.facilityId,
                    ) &&
                    displayCapabilities(profile.id).has("care.task.accept"),
                )
                .map((profile) => ({ value: profile.id, label: profile.name }))}
              onValueChange={(value) => {
                setReceiver(value);
                setKey(crypto.randomUUID());
                setError("");
              }}
            />
          )}
          <FormField
            label={canPropose ? "Handover Reason" : "Response Reason"}
            name="handoverReason"
          >
            {(control) => (
              <Textarea
                {...control}
                value={reason}
                onChange={(event) => {
                  setReason(event.target.value);
                  setKey(crypto.randomUUID());
                  setError("");
                }}
              />
            )}
          </FormField>
          <FormActions>
            {canPropose && <Button type="submit">Propose Handover</Button>}
            {canRespond && (
              <>
                <Button
                  type="button"
                  disabled={Boolean(changed)}
                  onClick={() =>
                    save(() =>
                      followUpHandoverRepository.respond(
                        record.publicId,
                        basis,
                        proposalBasis ?? 0,
                        "accept",
                        reason,
                        context,
                        key,
                      ),
                    )
                  }
                >
                  Accept Handover
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    save(() =>
                      followUpHandoverRepository.respond(
                        record.publicId,
                        basis,
                        proposalBasis ?? 0,
                        "decline",
                        reason,
                        context,
                        key,
                      ),
                    )
                  }
                >
                  Decline Handover
                </Button>
              </>
            )}
            {canWithdraw && (
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  save(() =>
                    followUpHandoverRepository.withdraw(
                      record.publicId,
                      basis,
                      proposalBasis ?? 0,
                      reason,
                      context,
                      key,
                    ),
                  )
                }
              >
                Withdraw Handover
              </Button>
            )}
          </FormActions>
        </form>
      )}
      {!pending && !canPropose && <EmptyState title="No Pending Handover" />}
      {(record.handovers?.length ?? 0) > 0 && (
        <FormSection title="Handover History">
          <ol className="grid gap-3">
            {record.handovers!.map((item) => (
              <li
                key={item.number}
                className="grid gap-2 rounded-md border p-4 text-sm"
              >
                <p className="font-medium">
                  {name(item.fromOwnerId)} → {name(item.receiverId)}
                </p>
                <p>{item.reason}</p>
                <p>
                  {item.state === "pending"
                    ? "Pending"
                    : item.state === "accepted"
                      ? "Accepted"
                      : item.state === "declined"
                        ? "Declined"
                        : "Withdrawn"}
                </p>
                {item.decisionReason && <p>{item.decisionReason}</p>}
              </li>
            ))}
          </ol>
        </FormSection>
      )}
    </div>
  );
}
