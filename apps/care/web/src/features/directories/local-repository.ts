"use client";
import {
  directoryInputSchema,
  directoryInput,
  type DirectoryInput,
  type DirectoryEntry,
  type DirectoryKind,
} from "@rikuj/care-contracts/directory-view";
import { facilities, organizations, profiles } from "../../config/workspace";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  type LocalActionContext,
} from "../local/action-context";
const entries: DirectoryEntry[] = facilities.map((facility, index) => ({
  kind: "facilities",
  publicId: `${facility.organization === "savera" ? "SVR" : "RVB"}-FCL-${String(index + 1).padStart(8, "0")}`,
  organizationId: facility.organization,
  facilityIds: [facility.id],
  name: facility.name,
  facilityType: facility.kind,
  operatingPartyName: organizations.find(
    (item) => item.id === facility.organization,
  )!.name,
  timezone: facility.timezone,
  address:
    facility.kind === "hospital"
      ? "12 Park Road, Jaipur"
      : "24 Lake Road, Jaipur",
  phone: "+91 90000 10000",
  status: "active",
  revision: 1,
  updatedAt: "2026-12-01T04:00:00Z",
  history: [],
}));
for (const [index, profile] of profiles.entries())
  for (const organization of organizations) {
    const sites = facilities
      .filter(
        (site) =>
          site.organization === organization.id &&
          (profile.facilities as readonly string[]).includes(site.id),
      )
      .map((site) => site.id);
    if (!sites.length) continue;
    entries.push({
      kind: "professionals",
      publicId: `${organization.id === "savera" ? "SVR" : "RVB"}-PER-${String(index + 1).padStart(8, "0")}`,
      organizationId: organization.id,
      facilityIds: sites,
      name: profile.name,
      email: profile.email,
      designation:
        profile.id === "doctor"
          ? "Consulting Doctor"
          : profile.id === "nurse"
            ? "Nursing Officer"
            : profile.id === "reception"
              ? "Reception Coordinator"
              : "Operations Administrator",
      serviceScope:
        profile.id === "doctor" ? "Consultation Services" : undefined,
      engagementText:
        profile.id === "doctor" ? "Visiting Professional" : "Staff Engagement",
      status: "active",
      revision: 1,
      updatedAt: "2026-12-01T04:00:00Z",
      history: [],
    });
  }

for (const organization of organizations) {
  const sites = facilities
    .filter((site) => site.organization === organization.id)
    .map((site) => site.id);
  const prefix = organization.id === "savera" ? "SVR" : "RVB";
  const add = (input: DirectoryInput, code: string, index: number) =>
    entries.push({
      ...input,
      organizationId: organization.id,
      facilityIds: sites,
      publicId: `${prefix}-${code}-${String(index).padStart(8, "0")}`,
      revision: 1,
      updatedAt: "2026-12-01T04:00:00Z",
      history: [],
    });
  [
    "General Consultation",
    "Dental Consultation",
    "Follow-Up Consultation",
    "Nursing Support",
  ].forEach((name, index) =>
    add(
      {
        kind: "services",
        name,
        serviceType: index === 3 ? "Support" : "Consultation",
        serviceCode: `SVC-${index + 1}`,
        status: "active",
        effectiveFrom: "2026-12-01",
      },
      "SVC",
      index + 1,
    ),
  );
  [
    "Laboratory Investigation A",
    "Laboratory Investigation B",
    "Blood Collection Service",
  ].forEach((name, index) =>
    add(
      {
        kind: "tests",
        name,
        testCode: `LAB-${index + 1}`,
        performingParty: "Lakeside Diagnostics",
        reportingParty: "Lakeside Diagnostics",
        collectionContext: organization.name,
        status: "active",
      },
      "TST",
      index + 1,
    ),
  );
  [
    "Dressing Pack",
    "Examination Instrument Set",
    "Optical Lens Catalogue Item",
  ].forEach((name, index) =>
    add(
      {
        kind: "products",
        name,
        productType: index === 1 ? "Instrument" : "Consumable",
        unitLabel: index === 1 ? "Set" : "Item",
        status: "active",
      },
      "PRD",
      index + 1,
    ),
  );
  [
    "Example Health Assurance",
    "Savera Employer Services",
    "Community Assistance Fund",
  ].forEach((name, index) =>
    add(
      {
        kind: "funding-parties",
        name,
        partyType:
          index === 0 ? "Insurer" : index === 1 ? "Employer" : "Assistance",
        sourceName: name,
        status: "active",
      },
      "FND",
      index + 1,
    ),
  );
  [
    "Lakeside Diagnostics",
    "Lake Road Pharmacy",
    "Home Support Services",
  ].forEach((name, index) =>
    add(
      {
        kind: "partners",
        name,
        operatorName: name,
        businessType:
          index === 0 ? "Laboratory" : index === 1 ? "Pharmacy" : "Home Care",
        status: "active",
      },
      "PTR",
      index + 1,
    ),
  );
  add(
    {
      kind: "classifications",
      name: "General Consultation",
      codeSystem: "Local Service Catalogue",
      code: "CONS-GEN",
      release: "2026-12",
      licenceNote: `Maintained By ${organization.name}`,
      status: "active",
    },
    "COD",
    1,
  );
}
type State = {
  version: 1;
  entries: DirectoryEntry[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, entries, receipts: {} };
export const directoryStore = createBrowserStore<State>(
  "rikuj.local.directories.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.entries)
      ? {
          ...state,
          receipts: state.receipts ?? {},
          entries: [
            ...state.entries,
            ...entries.filter(
              (seed) =>
                !state.entries.some((item) => item.publicId === seed.publicId),
            ),
          ],
        }
      : initial;
  },
);
const scoped = (entry: DirectoryEntry, context: LocalActionContext) =>
  entry.organizationId === context.organizationId &&
  entry.facilityIds.includes(context.facilityId);
export const directoryRepository = {
  list(kind: DirectoryKind, context: LocalActionContext) {
    return directoryStore
      .read()
      .entries.filter((entry) => entry.kind === kind && scoped(entry, context));
  },
  get(kind: DirectoryKind, id: string, context: LocalActionContext) {
    return directoryStore
      .read()
      .entries.find(
        (entry) =>
          entry.kind === kind &&
          entry.publicId === id &&
          scoped(entry, context),
      );
  },
  create(
    input: DirectoryInput,
    context: LocalActionContext,
    commandId: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = directoryInputSchema.parse(input);
    if (data.kind === "facilities")
      throw new Error("Add Clinics Through Organisation Setup");
    if (
      data.kind === "professionals" &&
      data.registrationReference &&
      !data.registrationSource
    )
      throw new Error("Add The Registration Source");
    if (!commandId) throw new Error("A Save Reference Is Required");
    const state = directoryStore.read();
    const signature = JSON.stringify({ data, context });
    const receipt = state.receipts[commandId];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error("This Save Reference Was Used For Different Changes");
      const existing = state.entries.find(
        (entry) =>
          entry.publicId === receipt.publicId && scoped(entry, context),
      );
      if (!existing) throw new Error("Saved Entry Is Not Available");
      return existing;
    }
    const code = {
      professionals: "PER",
      services: "SVC",
      tests: "TST",
      products: "PRD",
      "funding-parties": "FND",
      partners: "PTR",
      classifications: "COD",
    }[data.kind];
    const sequence =
      Math.max(
        0,
        ...state.entries
          .filter(
            (entry) =>
              entry.organizationId === context.organizationId &&
              entry.kind === data.kind,
          )
          .map((entry) => Number(entry.publicId.split("-").at(-1))),
      ) + 1;
    if (!Number.isSafeInteger(sequence) || sequence < 1)
      throw new Error("Directory Counter Needs Review");
    const at = new Date().toISOString();
    const entry: DirectoryEntry = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-${code}-${String(sequence).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityIds: [context.facilityId],
      revision: 1,
      createdAt: at,
      createdBy: context.actorId,
      updatedAt: at,
      history: [],
    };
    directoryStore.write({
      ...state,
      entries: [...state.entries, entry],
      receipts: {
        ...state.receipts,
        [commandId]: { signature, publicId: entry.publicId },
      },
    });
    return entry;
  },
  update(
    kind: DirectoryKind,
    id: string,
    input: DirectoryInput,
    revision: number,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "operations");
    const state = directoryStore.read();
    const entry = state.entries.find(
      (item) =>
        item.kind === kind && item.publicId === id && scoped(item, context),
    );
    if (!entry)
      throw new Error("Directory Entry Not Available In This Workspace");
    if (entry.revision !== revision)
      throw new Error(
        "This Entry Changed. Load The Current Record Before Saving.",
      );
    const data = directoryInputSchema.parse(input);
    if (data.kind !== kind) throw new Error("Directory Type Cannot Be Changed");
    if (
      data.kind === "professionals" &&
      data.registrationReference &&
      !data.registrationSource
    )
      throw new Error("Add The Registration Source");
    const at = new Date().toISOString();
    const next: DirectoryEntry = {
      ...data,
      publicId: entry.publicId,
      createdAt: entry.createdAt,
      createdBy: entry.createdBy,
      organizationId: entry.organizationId,
      facilityIds: entry.facilityIds,
      revision: entry.revision + 1,
      updatedAt: at,
      history: [
        ...entry.history,
        {
          revision: entry.revision,
          at,
          actorId: context.actorId,
          before: directoryInput(entry),
        },
      ],
    };
    directoryStore.write({
      ...state,
      entries: state.entries.map((item) =>
        item.publicId === id ? next : item,
      ),
    });
    return next;
  },
};
