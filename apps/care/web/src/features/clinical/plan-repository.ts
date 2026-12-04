"use client";
import {
  planInputSchema,
  type PlanInput,
  type PlanView,
  type PlanItemView,
} from "@rikuj/care-contracts/plan-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { directoryRepository } from "../directories/local-repository";
import { clinicalStore } from "./local-repository";
const initial: {
  version: 1;
  plans: PlanView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, plans: [], next: 1, receipts: {} };
export const planStore = createBrowserStore(
  "rikuj.local.plans.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.plans) && state.receipts
      ? state
      : initial;
  },
);
function itemData(item: PlanItemView) {
  const { name, serviceId, targetText, instructions, replacesIntentId } = item;
  return { name, serviceId, targetText, instructions, replacesIntentId };
}
export function planInput(record: PlanView): PlanInput {
  const version = record.versions.at(-1)!;
  return {
    patientId: record.patientId,
    title: version.title,
    consultationId: version.consultationId,
    revisionReason: undefined,
    items: version.items.map((item) => ({
      ...itemData(item),
      intentId: item.intentId,
    })),
  };
}
export function savePlan(
  input: PlanInput,
  context: LocalActionContext,
  key: string,
  publicId?: string,
  expectedVersion = 0,
) {
  assertLocalDuty(context, "clinical");
  if (context.actorId !== "doctor")
    throw new Error("Plan Drafting Requires The Authoring Doctor");
  const data = planInputSchema.parse(input);
  if (!patientRepository.get(context, data.patientId))
    throw new Error("Patient Not Found In This Workspace");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = planStore.read();
  const signature = JSON.stringify({
    data,
    context,
    publicId,
    expectedVersion,
  });
  const receipt = state.receipts[key];
  if (receipt) {
    if (receipt.signature !== signature)
      throw new Error("Save Reference Was Used For Different Plan Details");
    const saved = state.plans.find(
      (row) =>
        row.publicId === receipt.publicId &&
        inLocalScope(row, context) &&
        row.authorId === context.actorId,
    );
    if (!saved) throw new Error("Saved Plan Not Available");
    return saved;
  }
  const current = publicId
    ? state.plans.find(
        (row) =>
          row.publicId === publicId &&
          inLocalScope(row, context) &&
          row.authorId === context.actorId,
      )
    : undefined;
  if (publicId && !current)
    throw new Error("Plan Not Available For This Author And Workspace");
  if (current && current.patientId !== data.patientId)
    throw new Error("A Plan Cannot Be Moved To Another Patient");
  if ((current?.versions.at(-1)?.version ?? 0) !== expectedVersion)
    throw new Error("Plan Changed. Load The Current Version Before Saving");
  if (expectedVersion && !data.revisionReason)
    throw new Error("Enter The Revision Reason");
  if (
    data.consultationId &&
    !clinicalStore
      .read()
      .consultations.some(
        (row) =>
          row.publicId === data.consultationId &&
          row.patientId === data.patientId &&
          row.clinicianId === context.actorId &&
          inLocalScope(row, context),
      )
  )
    throw new Error("Consultation Does Not Match This Patient And Author");
  let next = state.next;
  const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
  const ref = (type: string) =>
    `${prefix}-${type}-${String(next++).padStart(8, "0")}`;
  const root = current?.publicId ?? ref("PLN");
  const used = new Set<string>();
  const known = current?.versions.flatMap((version) => version.items) ?? [];
  const previous = current?.versions.at(-1)?.items ?? [];
  const items: PlanItemView[] = data.items.map((item) => {
    if (
      item.serviceId &&
      !directoryRepository.get("services", item.serviceId, context)
    )
      throw new Error("A Planned Service Is Not In This Workspace");
    if (
      item.intentId &&
      !previous.some((old) => old.intentId === item.intentId)
    )
      throw new Error("An Existing Intent Is Not In The Current Plan Version");
    const intentId = item.intentId ?? ref("PLI");
    if (used.has(intentId)) throw new Error("The Same Intent Is Repeated");
    used.add(intentId);
    if (
      item.replacesIntentId &&
      (!known.some((old) => old.intentId === item.replacesIntentId) ||
        item.replacesIntentId === intentId)
    )
      throw new Error("Choose A Prior Intent From This Plan For Replacement");
    const values = {
      name: item.name,
      serviceId: item.serviceId,
      targetText: item.targetText,
      instructions: item.instructions,
      replacesIntentId: item.replacesIntentId,
    };
    const old = previous.find((old) => old.intentId === intentId);
    return {
      ...values,
      intentId,
      versionId:
        old && JSON.stringify(itemData(old)) === JSON.stringify(values)
          ? old.versionId
          : ref("PIV"),
    };
  });
  for (const item of items)
    if (
      item.replacesIntentId &&
      items.some((other) => other.intentId === item.replacesIntentId)
    )
      throw new Error("A Replaced Intent Cannot Also Remain In This Version");
  const version = {
    version: expectedVersion + 1,
    title: data.title,
    revisionReason: data.revisionReason,
    consultationId: data.consultationId,
    items,
    recordedAt: new Date().toISOString(),
    recordedBy: context.actorId,
  };
  const record: PlanView = current
    ? { ...current, versions: [...current.versions, version] }
    : {
        publicId: root,
        patientId: data.patientId,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        authorId: context.actorId,
        versions: [version],
      };
  planStore.write({
    ...state,
    next,
    plans: current
      ? state.plans.map((row) => (row === current ? record : row))
      : [...state.plans, record],
    receipts: {
      ...state.receipts,
      [key]: { signature, publicId: record.publicId },
    },
  });
  return record;
}
