import { z } from "zod";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const planItemSchema = z
  .object({
    intentId: z.string().optional(),
    name: z.string().trim().min(1, "Enter The Planned Work").max(300),
    serviceId: optional,
    targetText: optional,
    instructions: optional,
    replacesIntentId: optional,
  })
  .strict();
export const planInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    consultationId: optional,
    title: z.string().trim().min(1, "Enter A Plan Title").max(300),
    revisionReason: optional,
    items: z.array(planItemSchema).min(1, "Add At Least One Planned Item"),
  })
  .strict();
export type PlanInput = z.infer<typeof planInputSchema>;
export type PlanItemView = Omit<z.infer<typeof planItemSchema>, "intentId"> & {
  intentId: string;
  versionId: string;
};
export type PlanVersionView = {
  version: number;
  title: string;
  revisionReason?: string;
  consultationId?: string;
  items: PlanItemView[];
  recordedAt: string;
  recordedBy: string;
};
/** Local authored draft projection. Saving a plan is not consent, actual work, prescription issue or a charge. */
export type PlanView = {
  publicId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  authorId: string;
  versions: PlanVersionView[];
};
