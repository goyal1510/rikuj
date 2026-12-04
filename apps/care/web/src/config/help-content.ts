import { pageRegistry } from "./navigation";
type PageKey = ReturnType<typeof pageRegistry.pages>[number]["key"];
type Guide = {
  id: string;
  title: string;
  summary: string;
  steps: readonly string[];
  pageKey: PageKey;
};
export const helpGuides = [
  {
    id: "patient",
    title: "Find Or Register A Patient",
    summary: "Keep the local patient record and each appointment separate.",
    steps: [
      "Search the patient directory before creating another registration.",
      "Review existing identifiers and contact purposes when a possible match appears.",
      "If registration is needed, record known particulars and keep unknown details open for clarification.",
    ],
    pageKey: "patient.list",
  },
  {
    id: "arrival",
    title: "Book An Appointment Or Record A Walk-In",
    summary:
      "An appointment, arrival and routing to the doctor are different steps.",
    steps: [
      "Choose the correct clinic, patient and offered session when booking.",
      "Record check-in when the patient arrives, or register a walk-in through Arrivals.",
      "Route the recorded attendance to the appropriate service or doctor.",
    ],
    pageKey: "schedule.arrivals",
  },
  {
    id: "consultation",
    title: "Write And Review A Consultation Note",
    summary:
      "Review the saved note before signing; later changes retain their own history.",
    steps: [
      "Open the patient's consultation from the worklist.",
      "Capture the known clinical information and save the note.",
      "Review the exact saved version before signing. Record later changes as an addendum.",
    ],
    pageKey: "clinical.work",
  },
  {
    id: "plans",
    title: "Keep Planned And Completed Work Separate",
    summary:
      "A treatment plan describes intended work; a work record describes what actually happened.",
    steps: [
      "Use treatment-plan versions to preserve changed future instructions.",
      "Record actual work with its scope, performer context and timing.",
      "When linking a plan, choose the exact item/version and explain the association.",
    ],
    pageKey: "clinical.plans",
  },
  {
    id: "billing",
    title: "Prepare An Estimate Or Bill Review Draft",
    summary:
      "A proposed estimate does not establish completed work or an issued bill.",
    steps: [
      "Prepare an estimate from the relevant proposed items and state the pricing assumptions.",
      "Review charge drafts against the exact recorded work and establish the charge scope and amount.",
      "Select exact charge versions for a bill review draft. Resolve its source review items before freezing for review.",
    ],
    pageKey: "finance.bills",
  },
  {
    id: "collection",
    title: "Record A Collection Or Advance",
    summary:
      "A report of payment is separate from evidence that money was received.",
    steps: [
      "Record the reported payer, receiving context, amount, currency and source references.",
      "Keep an unmatched patient association open rather than creating a patient to fit the payment.",
      "Add receipt or exception evidence separately. Use the history to follow later clarifications.",
    ],
    pageKey: "finance.collections",
  },
  {
    id: "requests",
    title: "Ask Another Team Member For Information",
    summary:
      "Keep the request linked to the relevant patient and record context.",
    steps: [
      "Choose the patient and exact related record when needed.",
      "Select the recipient, describe the missing information and attach the relevant permitted documents.",
      "Follow the conversation and its history. Reading a notification does not close the request.",
    ],
    pageKey: "operations.requests",
  },
  {
    id: "views",
    title: "Save Your Table Preferences",
    summary:
      "Personal defaults and individual saved page views have separate purposes.",
    steps: [
      "Use My Preferences for the default rows per page and row density.",
      "Use a page's table controls for its columns, sorting, grouping and individual layout.",
      "Use Reset View on a page to apply your current defaults and clear that view's layout choices.",
    ],
    pageKey: "personal.preferences",
  },
] as const satisfies readonly Guide[];
