import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
export const reportRangeSchema = z
  .object({
    from: z.string().refine(isCivilDate, "Enter A Valid Start Date"),
    through: z.string().refine(isCivilDate, "Enter A Valid End Date"),
  })
  .refine((value) => value.from <= value.through, {
    path: ["through"],
    message: "End Date Must Not Precede Start Date",
  });
export type ReportRange = z.infer<typeof reportRangeSchema>;
export const flowCohortOptions = [
  { value: "all", label: "All Included Activity" },
  { value: "appointments", label: "Confirmed Appointments" },
  { value: "cancelled", label: "Cancelled Appointments" },
  { value: "arrivals", label: "Recorded Arrivals" },
  { value: "consultations", label: "Consultations Started" },
  { value: "unsigned", label: "Consultations With Unsigned Latest Notes" },
] as const;
export type FlowCohort = (typeof flowCohortOptions)[number]["value"];
export const flowMetricDefinitions = [
  {
    key: "appointments",
    label: "Confirmed Appointments",
    basis:
      "Current confirmed appointment versions whose current scheduled local date is within the inclusive range. Not a historical as-of or attended count.",
  },
  {
    key: "arrivals",
    label: "Recorded Arrivals",
    basis:
      "Attendance records entered within the range, using their recorded instant in the selected site's timezone. Not reported physical-arrival time or unique patients.",
  },
  {
    key: "consultations",
    label: "Consultations Started",
    basis:
      "Consultation records started within the range in the selected site's timezone. Not completed care, signed notes or unique patients.",
  },
  {
    key: "unsigned",
    label: "Unsigned Latest Notes",
    basis:
      "Consultations started in the range whose latest existing note is currently unsigned. A consultation with no note is separate; this is not historical signing status.",
  },
] as const;
export type FlowReportRow = {
  id: string;
  sourceId: string;
  patientId: string;
  patientName: string;
  kind: "appointment" | "attendance" | "consultation";
  date: string;
  timingText: string;
  stateText: string;
  unsignedLatest: boolean;
  noteNotRecorded: boolean;
};
export type FlowReport = {
  range: ReportRange;
  timezone: string;
  generatedAt: string;
  rows: FlowReportRow[];
  sourceFingerprint: string;
  excludedLinks: number;
  invalidDates: number;
};

export const stockReportMetricDefinitions = [
  {
    key: "all",
    label: "Recorded Holdings",
    basis:
      "Count of scoped stock holdings recorded in the local source. This is not a sum of quantities or complete physical inventory.",
  },
  {
    key: "held",
    label: "Held Or Unknown Availability",
    basis:
      "Holding records whose latest recorded availability is held or not recorded. Quantity, expiry and suitability remain separate.",
  },
  {
    key: "negative",
    label: "Negative Recorded Balances",
    basis:
      "Holding records whose exact opening-plus-movement quantity is below zero. Does not prescribe a correction or create stock.",
  },
  {
    key: "calculation",
    label: "Unestablished Balances",
    basis:
      "Holdings for which exact balance calculation could not be established within supported precision. They are not treated as zero.",
  },
] as const;
export type StockReportCohort =
  (typeof stockReportMetricDefinitions)[number]["key"];
export const workReportMetricDefinitions = [
  {
    key: "open_followup",
    label: "Open Follow-Up Records",
    basis:
      "Recorded follow-ups other than resolved or cancelled. Includes proposed, accepted, in progress and deferred work; not all clinical work or staff productivity.",
  },
  {
    key: "proposed",
    label: "Awaiting Follow-Up Acceptance",
    basis:
      "Follow-ups currently proposed to an intended receiver. An intended owner is not proof that they accepted responsibility.",
  },
  {
    key: "deferred",
    label: "Deferred Follow-Up Records",
    basis:
      "Follow-ups explicitly recorded as deferred. This does not infer lateness, clinical urgency or a new due date.",
  },
  {
    key: "open_conversation",
    label: "Open Request Conversations",
    basis:
      "Accessible patient request conversations currently open. Messages are not separate work items or evidence that a recipient read or accepted work.",
  },
] as const;
export type WorkReportCohort =
  (typeof workReportMetricDefinitions)[number]["key"] | "all";

export const financialReportKinds = [
  { value: "all", label: "All Included Sources" },
  { value: "reports", label: "Source Reports Only" },
  { value: "balance", label: "Supplied Balance Summaries" },
  { value: "collection", label: "Collection Reports" },
  { value: "claim", label: "Supplied Claims" },
  { value: "obligation", label: "Supplier Obligations" },
  { value: "refund", label: "Credit And Refund Requests" },
  { value: "settlement", label: "Settlement Sources" },
] as const;
export type FinancialReportFilter =
  (typeof financialReportKinds)[number]["value"];
export type FinancialReportKind = Exclude<
  FinancialReportFilter,
  "all" | "reports"
>;
export const financialReportMetricDefinitions = [
  {
    key: "patient",
    label: "Source Patient Balance",
    basis:
      "Sum of supported patient remaining amounts from scoped supplied financial summaries. Missing/conflicting summary balances remain unknown. Claims, payment reports and requests are not added.",
  },
  {
    key: "employer",
    label: "Source Employer Balance",
    basis:
      "Sum of supported employer remaining amounts from scoped supplied financial summaries. An unpaid employer portion is not reassigned to the patient.",
  },
  {
    key: "summaries",
    label: "Supplied Summaries",
    basis:
      "Count of included financial summary records. This does not establish completeness, a balance-as-of date or period close.",
  },
  {
    key: "reports",
    label: "Source Report Records",
    basis:
      "Count of included collection, claim, supplier obligation, refund request and settlement source records. Related records may describe the same financial event; this is not a count or sum of transactions.",
  },
] as const;
