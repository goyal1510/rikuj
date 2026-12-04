import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
export const followUpSourceSchema = z
  .object({
    kind: z.enum(["patient", "consultation", "report", "work", "prescription"]),
    id: z.string().min(1),
    version: z.number().int().positive().optional(),
    itemId: z.string().optional(),
  })
  .strict();
export const followUpInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    actionText: z
      .string()
      .trim()
      .min(1, "Describe The Remaining Action")
      .max(5000),
    reasonText: z
      .string()
      .trim()
      .min(1, "Record Why This Action Is Needed")
      .max(5000),
    maintainingFunction: z
      .string()
      .trim()
      .min(1, "Record The Responsible Function")
      .max(300),
    ownerId: z.string().min(1, "Select The Intended Receiver"),
    intendedOn: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.string().refine(isCivilDate, "Enter A Valid Stated Date").optional(),
    ),
    source: followUpSourceSchema,
  })
  .strict();
export type FollowUpInput = z.infer<typeof followUpInputSchema>;
export type FollowUpSource = z.infer<typeof followUpSourceSchema>;
export type FollowUpState =
  | "proposed"
  | "accepted"
  | "in_progress"
  | "resolved"
  | "deferred"
  | "cancelled";
export type FollowUpAction = Exclude<FollowUpState, "proposed"> | "reopened";
export type FollowUpView = FollowUpInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  createdBy: string;
  createdAt: string;
  sourceLabel: string;
  revision: number;
  state: FollowUpState;
  events: {
    kind: FollowUpState | "reopened";
    at: string;
    actorId: string;
    note: string;
    resolutionEvidence?: string;
  }[];
};
export const followUpStateLabels = {
  proposed: "Proposed",
  accepted: "Accepted",
  in_progress: "In Progress",
  resolved: "Resolved",
  deferred: "Deferred",
  cancelled: "Cancelled",
} as const;
