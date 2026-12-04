"use client";
import {
  patientRegistrationSchema,
  patientViewSchema,
  registrationFromPatient,
  type PatientView,
  type PatientScope,
  type PatientRegistration,
} from "@rikuj/care-contracts/patient-view";
import { facilities } from "../../config/workspace";
import { createBrowserStore } from "../local/browser-store";

export const operatingDate = "2026-12-02";
export const registrationStatuses = [
  {
    value: "registered",
    label: "Registered",
    tone: "success",
    indicator: "check",
  },
  {
    value: "needs_review",
    label: "Needs Review",
    tone: "warning",
    indicator: "alert",
  },
  {
    value: "provisional",
    label: "Provisional",
    tone: "neutral",
    indicator: "info",
  },
] as const;
const names = [
  "Asha Sharma",
  "Kabir Singh",
  "Meera Khanna",
  "Rohan Mehta",
  "Priya Nair",
  "Anil Verma",
  "Kavita Iyer",
  "Neeraj Gupta",
  "Suman Desai",
  "Vivek Rao",
  "Pooja Joshi",
  "Rahul Kapoor",
  "Nisha Patel",
  "Arun Bhat",
  "Divya Sethi",
  "Farhan Ali",
  "Geeta Menon",
  "Harish Jain",
  "Indu Shah",
  "Jatin Suri",
  "Kiran Das",
  "Lata Pillai",
  "Manoj Sen",
  "Neha Agarwal",
  "Om Prakash",
  "Parul Vyas",
  "Qasim Khan",
  "Reena Roy",
  "Sanjay Garg",
  "Tara Bose",
  "Uma Devi",
  "Varun Malhotra",
  "Wasim Sheikh",
  "Yamini Mishra",
  "Zoya Mir",
  "Deepak Sharma",
];
const initialPatients: PatientView[] = names.map((recordedName, index) => ({
  revision: 1,
  publicId: `SVR-PAT-${String(index + 1).padStart(8, "0")}`,
  organizationId: "savera",
  facilityIds:
    index < 26 ? ["north"] : index < 28 ? ["north", "hospital"] : ["hospital"],
  recordedName,
  dateOfBirth:
    index % 7 === 0
      ? undefined
      : `${1975 + (index % 28)}-${String((index % 12) + 1).padStart(2, "0")}-15`,
  sourceGenderText: index % 2 ? "Male" : "Female",
  preferredLanguageText: index % 3 ? "Hindi" : "English",
  contactPhone: index % 9 ? `+91 90000 ${String(10000 + index)}` : undefined,
  contactPurpose: index % 9 ? "Patient Contact" : undefined,
  addressText: `${index + 1}, Lake Road, Jaipur`,
  relatedPeople: [],
  registrationStatus: index % 8 === 0 ? "needs_review" : "registered",
  createdAt: `2026-11-${String((index % 28) + 1).padStart(2, "0")}T04:00:00Z`,
  updatedAt: "2026-12-01T04:00:00Z",
}));
initialPatients.push(
  ...names.slice(0, 8).map((recordedName, index) => ({
    revision: 1,
    publicId: `RVB-PAT-${String(index + 1).padStart(8, "0")}`,
    organizationId: "riverbend",
    facilityIds: ["riverbend"],
    recordedName,
    sourceGenderText: index % 2 ? "Male" : "Female",
    registrationStatus: "registered",
    relatedPeople: [],
    createdAt: "2026-12-01T04:00:00Z",
    updatedAt: "2026-12-01T04:00:00Z",
  })),
);
export type PatientActionContext = PatientScope & { actorId: string };
export type PatientHistory = {
  publicId: string;
  revision: number;
  actorId: string;
  at: string;
  action: "registered" | "updated";
  before?: PatientRegistration;
};
type PatientState = {
  version: 1;
  patients: PatientView[];
  next: Record<string, number>;
  commands: Record<string, { publicId: string; fingerprint: string }>;
  history: PatientHistory[];
};
const initial: PatientState = {
  version: 1,
  patients: initialPatients,
  next: { savera: 37, riverbend: 9 },
  commands: {},
  history: [],
};
const inScope = (patient: PatientView, scope: PatientScope) =>
  patient.organizationId === scope.organizationId &&
  patient.facilityIds.includes(scope.facilityId);
export const patientStore = createBrowserStore<PatientState>(
  "rikuj.local.patients.v1",
  initial,
  (value) => {
    if (!value || typeof value !== "object") return initial;
    const state = value as PatientState;
    if (
      state.version !== 1 ||
      !Array.isArray(state.patients) ||
      !state.next ||
      !state.commands
    )
      return initial;
    // Initial prototypes predate local revision metadata; preserve those fictional records.
    const patients = state.patients.map((patient) =>
      patientViewSchema.parse({ ...patient, revision: patient.revision ?? 1 }),
    );
    return {
      ...state,
      patients,
      history: Array.isArray(state.history) ? state.history : [],
    };
  },
);
function validateContext(context: PatientActionContext) {
  if (
    !context.actorId ||
    !facilities.some(
      (facility) =>
        facility.id === context.facilityId &&
        facility.organization === context.organizationId,
    )
  )
    throw new Error("Invalid Registration Workspace");
}
function fingerprint(
  operation: string,
  data: PatientRegistration,
  context: PatientActionContext,
) {
  return JSON.stringify({
    operation,
    data,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    actorId: context.actorId,
  });
}
function replay(
  state: PatientState,
  commandId: string,
  signature: string,
  context: PatientActionContext,
) {
  if (!commandId) throw new Error("A Save Reference Is Required");
  const receipt = state.commands[commandId];
  if (!receipt) return undefined;
  if (receipt.fingerprint !== signature)
    throw new Error(
      "This Save Reference Was Already Used For Different Changes",
    );
  const patient = state.patients.find(
    (item) => item.publicId === receipt.publicId && inScope(item, context),
  );
  if (!patient) throw new Error("This Save Belongs To Another Workspace");
  return patient;
}
export const patientRepository = {
  list: (scope: PatientScope) =>
    patientStore.read().patients.filter((patient) => inScope(patient, scope)),
  get: (scope: PatientScope, publicId: string) =>
    patientStore
      .read()
      .patients.find(
        (patient) => patient.publicId === publicId && inScope(patient, scope),
      ),
  create(
    input: PatientRegistration,
    context: PatientActionContext,
    commandId: string,
  ) {
    validateContext(context);
    const data = patientRegistrationSchema.parse(input);
    const state = patientStore.read();
    const signature = fingerprint("create", data, context);
    const existing = replay(state, commandId, signature, context);
    if (existing) return existing;
    const counter = state.next[context.organizationId];
    if (!Number.isSafeInteger(counter) || counter! < 1)
      throw new Error("Registration Counter Needs Review");
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const now = new Date().toISOString();
    const patient: PatientView = {
      ...data,
      publicId: `${prefix}-PAT-${String(counter).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityIds: [context.facilityId],
      registrationStatus: data.recordedName ? "registered" : "provisional",
      revision: 1,
      createdAt: now,
      updatedAt: now,
    };
    if (state.patients.some((item) => item.publicId === patient.publicId))
      throw new Error("Registration Counter Conflicts With An Existing Record");
    patientStore.write({
      ...state,
      patients: [...state.patients, patient],
      next: { ...state.next, [context.organizationId]: counter! + 1 },
      commands: {
        ...state.commands,
        [commandId]: { publicId: patient.publicId, fingerprint: signature },
      },
      history: [
        ...state.history,
        {
          publicId: patient.publicId,
          revision: 1,
          actorId: context.actorId,
          at: now,
          action: "registered",
        },
      ],
    });
    return patient;
  },
  update(
    publicId: string,
    input: PatientRegistration,
    context: PatientActionContext,
    expectedRevision: number,
    commandId: string,
  ) {
    validateContext(context);
    const data = patientRegistrationSchema.parse(input);
    const state = patientStore.read();
    const signature = fingerprint(
      `update:${publicId}:${expectedRevision}`,
      data,
      context,
    );
    const existing = replay(state, commandId, signature, context);
    if (existing) return existing;
    const current = state.patients.find(
      (patient) => patient.publicId === publicId && inScope(patient, context),
    );
    if (!current) throw new Error("Patient Not Found In This Workspace");
    if (current.revision !== expectedRevision)
      throw new Error(
        "The Patient Record Changed. Reload Before Saving Again.",
      );
    const now = new Date().toISOString();
    const patient: PatientView = {
      ...current,
      ...Object.fromEntries(
        Object.keys(patientRegistrationSchema.shape).map((key) => [
          key,
          undefined,
        ]),
      ),
      ...data,
      revision: current.revision + 1,
      updatedAt: now,
    };
    patientStore.write({
      ...state,
      patients: state.patients.map((item) =>
        item.publicId === publicId ? patient : item,
      ),
      commands: {
        ...state.commands,
        [commandId]: { publicId, fingerprint: signature },
      },
      history: [
        ...state.history,
        {
          publicId,
          revision: patient.revision,
          actorId: context.actorId,
          at: now,
          action: "updated",
          before: registrationFromPatient(current),
        },
      ],
    });
    return patient;
  },
};
export type { PatientView, PatientScope };
