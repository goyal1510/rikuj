import { z } from "zod";
export const helpRequestKinds = [
  { value: "question", label: "Question" },
  { value: "problem", label: "Problem" },
  { value: "suggestion", label: "Suggestion" },
] as const;
export const helpRequestSchema = z
  .object({
    subject: z.string().trim().min(1, "Enter The Request Subject").max(300),
    kind: z.enum(["question", "problem", "suggestion"]),
    bodyText: z.string().trim().min(1, "Describe Your Request").max(10000),
    pageKey: z.string().min(1).max(150).optional(),
  })
  .strict();
export const helpRequestMessageSchema = z
  .string()
  .trim()
  .min(1, "Record A Note Or Reason")
  .max(10000);
export type HelpRequestInput = z.infer<typeof helpRequestSchema>;
export type HelpRequestView = HelpRequestInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  actorId: string;
  state: "open" | "withdrawn";
  revision: number;
  createdAt: string;
  updatedAt: string;
  events: {
    kind: "created" | "note" | "withdrawn" | "reopened";
    bodyText: string;
    recordedAt: string;
    recordedBy: string;
  }[];
};
export const helpRequestStates = {
  open: "Open",
  withdrawn: "Withdrawn",
} as const;
export const helpRequestEventLabels = {
  created: "Request Saved",
  note: "Note Added",
  withdrawn: "Request Withdrawn",
  reopened: "Request Reopened",
} as const;

export const helpRequestActivitySchema = z
  .object({
    kind: z.enum(["note", "withdraw", "reopen"]),
    bodyText: helpRequestMessageSchema,
    expectedRevision: z.number().int().positive(),
  })
  .strict();
export type HelpRequestActivityInput = z.infer<
  typeof helpRequestActivitySchema
>;
export const helpRequestActionOptions = [
  { value: "note", label: "Add Note" },
  { value: "withdraw", label: "Withdraw Request" },
  { value: "reopen", label: "Reopen Request" },
] as const;
