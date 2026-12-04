import { z } from "zod";
export const conversationInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    subject: z.string().trim().min(1, "Enter A Subject").max(300),
    ownerId: z.string().min(1, "Select The Recipient"),
    contextKind: z.enum(["patient", "hospital", "consultation", "document"]),
    contextReference: z.string().optional(),
    body: z.string().trim().min(1, "Enter The Request").max(10000),
    documentIds: z.array(z.string()).max(10).default([]),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.contextKind !== "patient" && !value.contextReference)
      context.addIssue({
        code: "custom",
        path: ["contextReference"],
        message: "Select The Exact Related Record",
      });
    if (value.contextKind === "patient" && value.contextReference)
      context.addIssue({
        code: "custom",
        path: ["contextReference"],
        message: "Patient Context Does Not Need Another Record",
      });
  });
export type ConversationInput = z.infer<typeof conversationInputSchema>;
export type ConversationMessage = {
  publicId: string;
  body: string;
  documentIds: string[];
  actorId: string;
  at: string;
  kind: "request" | "reply" | "closed" | "reopened";
};
export type ConversationView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  subject: string;
  ownerId: string;
  createdBy: string;
  contextKind: ConversationInput["contextKind"];
  contextReference?: string;
  revision: number;
  state: "open" | "closed";
  messages: ConversationMessage[];
};
