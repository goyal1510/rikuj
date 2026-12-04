import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Home Equipment Context")
  .max(5000);
export const homeEquipmentFields = [
  { key: "title", label: "Equipment Supply Request", mode: "text" },
  {
    key: "recipientContext",
    label: "Recipient And Stated Relationship",
    mode: "area",
  },
  {
    key: "equipmentContext",
    label: "Equipment And Unit Identity Context",
    mode: "area",
  },
  {
    key: "locationContext",
    label: "Home Location And Access Context",
    mode: "area",
  },
  {
    key: "scopeText",
    label: "Requested Supply And Instruction Basis",
    mode: "area",
  },
  {
    key: "commercialContext",
    label: "Ownership, Hire And Payment Context",
    mode: "area",
  },
] as const;
export const homeEquipmentSchema = sourceEvidenceSchema
  .extend({
    title: text,
    recipientContext: text,
    equipmentContext: text,
    locationContext: text,
    scopeText: text,
    commercialContext: text,
    serviceId: optionalSourceText,
    serviceVersion: z.number().int().positive().optional(),
    serviceEventCount: z.number().int().nonnegative().optional(),
    equipmentId: optionalSourceText,
    equipmentEventCount: z.number().int().nonnegative().optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    const serviceParts = [
      Boolean(value.serviceId),
      value.serviceVersion !== undefined,
      value.serviceEventCount !== undefined,
    ];
    if (serviceParts.some(Boolean) && !serviceParts.every(Boolean))
      ctx.addIssue({
        code: "custom",
        path: ["serviceId"],
        message:
          "Keep The Service And Its Exact Version/Activity Basis Together",
      });
    if (
      Boolean(value.equipmentId) !==
      (value.equipmentEventCount !== undefined)
    )
      ctx.addIssue({
        code: "custom",
        path: ["equipmentId"],
        message: "Keep The Unit And Its Exact Activity Basis Together",
      });
  });
export const homeEquipmentActivityOptions = [
  { value: "dispatch", label: "Source Dispatch Account" },
  { value: "delivery", label: "Source Delivery Account" },
  { value: "receipt", label: "Recipient Receipt Account" },
  { value: "installation", label: "Installation Or Training Account" },
  { value: "use", label: "Reported Use Account" },
  { value: "pickup", label: "Return Pickup Account" },
  { value: "return_receipt", label: "Return Receipt Account" },
  { value: "check", label: "Condition Check Account" },
  { value: "issue", label: "Discrepancy Or Fault Account" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const homeEquipmentActivityFields = [
  {
    key: "scopeText",
    label: "Reported Movement Or Action And Limits",
    mode: "area",
  },
  {
    key: "unitContext",
    label: "Actual Unit, Condition And Uncertainty",
    mode: "area",
  },
  {
    key: "custodyContext",
    label: "Sending, Receiving Or Responsible Party",
    mode: "area",
  },
] as const;
export const homeEquipmentActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "dispatch",
      "delivery",
      "receipt",
      "installation",
      "use",
      "pickup",
      "return_receipt",
      "check",
      "issue",
      "clarification",
    ]),
    scopeText: text,
    unitContext: text,
    custodyContext: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Home Equipment Source Files Are Not Available"),
  })
  .strict();
export type HomeEquipmentInput = z.input<typeof homeEquipmentSchema>;
export type HomeEquipmentActivityInput = z.input<
  typeof homeEquipmentActivitySchema
>;
export type HomeEquipmentView = z.output<typeof homeEquipmentSchema> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  serviceTitle?: string;
  patientName?: string;
  unitSnapshot?: {
    name: string;
    identityContext: string;
    assetReference?: string;
    assetIssuer?: string;
    availability: string;
  };
  events: (z.output<typeof homeEquipmentActivitySchema> & {
    publicId: string;
    recordedAt: string;
    recordedBy: string;
  })[];
};
/** Gaps identify absent linked documentary accounts; no receipt/use/readiness inference. */
export function homeEquipmentGaps(row: HomeEquipmentView) {
  return row.events.flatMap((event) =>
    event.kind === "delivery" &&
    !row.events.some(
      (other) =>
        other.kind === "receipt" && other.relatedActivityId === event.publicId,
    )
      ? [
          {
            activityId: event.publicId,
            message: "Delivery Has No Linked Recipient Receipt Account",
          },
        ]
      : event.kind === "pickup" &&
          !row.events.some(
            (other) =>
              other.kind === "return_receipt" &&
              other.relatedActivityId === event.publicId,
          )
        ? [
            {
              activityId: event.publicId,
              message: "Pickup Has No Linked Return Receipt Account",
            },
          ]
        : [],
  );
}
