import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
import {
  sourceMoneyShape,
  sourceMoneyFieldDefinitions,
  validateSourceMoney,
} from "./source-money-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import type { EngagementVersion } from "./engagement-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Payroll Source Context")
  .max(5000);
export const payrollFields = [
  { key: "title", label: "Payroll Work", mode: "text" },
  {
    key: "periodContext",
    label: "Pay Period And Cutoff As Supplied",
    mode: "area",
  },
  {
    key: "inputContext",
    label: "Proposed Terms, Attendance, Leave And Adjustments",
    mode: "area",
  },
  { key: "scopeText", label: "Employer And Included Work Scope", mode: "area" },
  { key: "sourceReference", label: "Source Payroll Reference", mode: "text" },
  { key: "referenceIssuer", label: "Payroll Reference Issuer", mode: "text" },
  { key: "changeReason", label: "Input Version Change Reason", mode: "area" },
] as const;
export const payrollSchema = sourceEvidenceSchema
  .extend({
    engagementId: z.string().min(1),
    engagementVersion: z.number().int().positive(),
    title: text,
    periodContext: text,
    inputContext: text,
    scopeText: text,
    sourceReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    changeReason: optionalSourceText,
  })
  .strict()
  .superRefine((v, c) => {
    if (Boolean(v.sourceReference) !== Boolean(v.referenceIssuer))
      c.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep Payroll Reference And Issuer Together",
      });
  });
export const payrollAccountOptions = [
  { value: "input_review", label: "Source Input Review" },
  { value: "input_approval", label: "Source Input Approval Account" },
  { value: "external_result", label: "External Payroll Result" },
  { value: "instruction", label: "Source Payment Instruction" },
  { value: "employer_debit", label: "Employer Debit Account" },
  { value: "worker_credit", label: "Worker Credit Account" },
  { value: "returned", label: "Returned Payment Account" },
  { value: "query", label: "Payroll Correction Query" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const payrollMoneyKinds = [
  "external_result",
  "instruction",
  "employer_debit",
  "worker_credit",
  "returned",
] as const;
export const payrollMoneyFields = [
  ...sourceMoneyFieldDefinitions,
  {
    key: "transactionReference",
    label: "Source Transaction Reference",
    mode: "text",
  },
  {
    key: "transactionIssuer",
    label: "Transaction Reference Issuer",
    mode: "text",
  },
] as const;
export const payrollAccountFields = [
  { key: "scopeText", label: "Source Payroll Action And Limits", mode: "area" },
  {
    key: "payeeContext",
    label: "Employer, Worker And Account Alias Context",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Responsible Function",
    mode: "area",
  },
] as const;
export const payrollAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "input_review",
      "input_approval",
      "external_result",
      "instruction",
      "employer_debit",
      "worker_credit",
      "returned",
      "query",
      "clarification",
    ]),
    scopeText: text,
    payeeContext: text,
    remainingWork: text,
    relatedActivityId: optionalSourceText,
    ...sourceMoneyShape,
    transactionReference: optionalSourceText,
    transactionIssuer: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(
        0,
        "General Payroll File Or Bank Instruction Upload Is Not Available",
      ),
  })
  .strict()
  .superRefine((v, c) => {
    validateSourceMoney(v, c);
    if (Boolean(v.transactionReference) !== Boolean(v.transactionIssuer))
      c.addIssue({
        code: "custom",
        path: ["transactionReference"],
        message: "Keep Transaction Reference And Issuer Together",
      });
    if (
      !(payrollMoneyKinds as readonly string[]).includes(v.kind) &&
      [
        v.amount,
        v.currency,
        v.amountContext,
        v.transactionReference,
        v.transactionIssuer,
      ].some((value) => value !== undefined)
    )
      c.addIssue({
        code: "custom",
        path: ["kind"],
        message: "Use A Payroll Result Or Money Account For Monetary Evidence",
      });
  });
export type PayrollInput = z.input<typeof payrollSchema>;
export type PayrollVersion = z.output<typeof payrollSchema> &
  RecordedSourceEvidence & {
    version: number;
    engagementSnapshot: EngagementVersion;
  };
export type PayrollAccountInput = z.input<typeof payrollAccountSchema>;
export type PayrollView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: PayrollVersion[];
  events: (z.output<typeof payrollAccountSchema> &
    RecordedSourceEvidence & { publicId: string; inputVersion: number })[];
};
export function payrollReview(row: PayrollView, version: number) {
  const events = row.events.filter((e) => e.inputVersion === version),
    flags: string[] = [];
  if (
    events.some(
      (e) =>
        e.kind === "instruction" &&
        !events.some(
          (p) =>
            p.kind === "external_result" && p.publicId === e.relatedActivityId,
        ),
    )
  )
    flags.push("Instruction Has No Linked External Payroll Result");
  if (
    events.some(
      (e) =>
        ["worker_credit", "employer_debit", "returned"].includes(e.kind) &&
        !events.some(
          (p) => p.kind === "instruction" && p.publicId === e.relatedActivityId,
        ),
    )
  )
    flags.push("Money Evidence Has No Linked Payment Instruction");
  if (
    events.some(
      (e) =>
        e.kind === "employer_debit" &&
        !events.some(
          (p) =>
            p.kind === "worker_credit" &&
            p.relatedActivityId &&
            p.relatedActivityId === e.relatedActivityId,
        ),
    )
  )
    flags.push("Employer Debit Does Not Establish Worker Credit");
  if (
    events.some(
      (e) =>
        e.kind === "worker_credit" &&
        events.some(
          (p) =>
            p.kind === "returned" &&
            p.relatedActivityId &&
            p.relatedActivityId === e.relatedActivityId,
        ),
    )
  )
    flags.push("Credit And Returned-Payment Accounts Need Review");
  if (
    events.some(
      (e) =>
        ["instruction", "worker_credit", "employer_debit", "returned"].includes(
          e.kind,
        ) &&
        e.relatedActivityId &&
        (() => {
          const p = events.find((p) => p.publicId === e.relatedActivityId);
          return (
            p &&
            (e.amount === undefined ||
              p.amount === undefined ||
              !e.currency ||
              e.currency !== p.currency ||
              compareDecimalAmounts(e.amount, p.amount) !== 0)
          );
        })(),
    )
  )
    flags.push("Source Amount Or Currency Needs Review");
  if (
    events.some(
      (e) =>
        e.kind === "worker_credit" &&
        e.relatedActivityId &&
        events.filter(
          (p) =>
            p.kind === "worker_credit" &&
            p.relatedActivityId === e.relatedActivityId,
        ).length > 1,
    )
  )
    flags.push(
      "Multiple Worker Credit Accounts Need Portion Or Duplicate Review",
    );
  return flags;
}
