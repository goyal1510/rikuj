import { pageRegistry } from "../../config/navigation";
import type {
  DirectoryKind,
  DirectoryInput,
} from "@rikuj/care-contracts/directory-view";
export const directoryDefinitions = {
  facilities: {
    pageKey: "directory.facilities",
    fields: [
      { name: "operatingPartyName", label: "Operating Organisation" },
      { name: "timezone", label: "Timezone", readonly: true },
    ],
  },
  professionals: {
    pageKey: "directory.professionals",
    fields: [
      { name: "designation", label: "Designation" },
      { name: "serviceScope", label: "Service Scope" },
      { name: "engagementText", label: "Engagement" },
      {
        name: "registrationReference",
        label: "Professional Registration Reference",
      },
      { name: "registrationSource", label: "Registration Source" },
    ],
  },
  services: {
    pageKey: "directory.services",
    fields: [
      { name: "serviceType", label: "Service Type" },
      { name: "serviceCode", label: "Local Service Code" },
      { name: "durationText", label: "Duration Description" },
      { name: "effectiveFrom", label: "Effective From", type: "date" },
    ],
  },
  tests: {
    pageKey: "directory.tests",
    fields: [
      { name: "testCode", label: "Local Test Reference" },
      { name: "specimenText", label: "Specimen Description" },
      { name: "performingParty", label: "Testing Organisation" },
      { name: "reportingParty", label: "Report Author Organisation" },
      { name: "collectionContext", label: "Collection Context" },
    ],
  },
  products: {
    pageKey: "directory.products",
    fields: [
      { name: "productType", label: "Product Type" },
      { name: "unitLabel", label: "Catalogue Unit" },
      { name: "manufacturer", label: "Manufacturer" },
      { name: "catalogueReference", label: "Catalogue Reference" },
    ],
  },
  "funding-parties": {
    pageKey: "directory.payers",
    fields: [
      { name: "partyType", label: "Party Type" },
      { name: "sourceName", label: "Source Name" },
      { name: "schemeContext", label: "Scheme Context" },
      { name: "sourceReference", label: "Source Reference" },
    ],
  },
  partners: {
    pageKey: "directory.partners",
    fields: [
      { name: "businessType", label: "Business Type" },
      { name: "operatorName", label: "Operating Organisation" },
      { name: "serviceScope", label: "Service Scope" },
      { name: "sourceReference", label: "Source Reference" },
    ],
  },
  classifications: {
    pageKey: "directory.codes",
    fields: [
      { name: "codeSystem", label: "Code System" },
      { name: "code", label: "Code" },
      { name: "release", label: "Release" },
      { name: "licenceNote", label: "Licence Context" },
    ],
  },
} as const;
export function parseDirectoryKind(value: string): DirectoryKind | undefined {
  return Object.hasOwn(directoryDefinitions, value)
    ? (value as DirectoryKind)
    : undefined;
}
export function entryClassification(entry: DirectoryInput) {
  switch (entry.kind) {
    case "facilities":
      return entry.facilityType === "clinic" ? "Clinic" : "Hospital";
    case "professionals":
      return entry.designation;
    case "services":
      return entry.serviceType;
    case "tests":
      return "Laboratory Test";
    case "products":
      return entry.productType;
    case "funding-parties":
      return entry.partyType;
    case "partners":
      return entry.businessType;
    case "classifications":
      return entry.codeSystem;
  }
}

export const directorySummaryFields: Record<
  DirectoryKind,
  readonly { name: string; label: string }[]
> = {
  facilities: [
    { name: "operatingPartyName", label: "Operating Organisation" },
    { name: "phone", label: "Phone" },
  ],
  professionals: [
    { name: "serviceScope", label: "Service Scope" },
    { name: "email", label: "Email" },
  ],
  services: [
    { name: "serviceCode", label: "Local Code" },
    { name: "effectiveFrom", label: "Effective From" },
  ],
  tests: [
    { name: "performingParty", label: "Testing Organisation" },
    { name: "reportingParty", label: "Reporting Organisation" },
  ],
  products: [
    { name: "unitLabel", label: "Unit" },
    { name: "manufacturer", label: "Manufacturer" },
  ],
  "funding-parties": [
    { name: "sourceName", label: "Source Name" },
    { name: "sourceReference", label: "Source Reference" },
  ],
  partners: [
    { name: "operatorName", label: "Operating Organisation" },
    { name: "serviceScope", label: "Service Scope" },
  ],
  classifications: [
    { name: "code", label: "Code" },
    { name: "release", label: "Release" },
  ],
};

export type DirectoryField = {
  name: string;
  label: string;
  readonly?: boolean;
  type?: string;
};
export function getDirectoryFields(kind: DirectoryKind): DirectoryField[] {
  return [
    { name: "name", label: "Name" },
    ...directoryDefinitions[kind].fields,
    ...(["facilities", "professionals", "funding-parties", "partners"].includes(
      kind,
    )
      ? [
          { name: "phone", label: "Phone" },
          { name: "email", label: "Email" },
          { name: "address", label: "Address" },
        ]
      : []),
  ];
}

export function getDirectoryDefinition(kind: DirectoryKind) {
  const definition = directoryDefinitions[kind];
  return { ...definition, title: pageRegistry.get(definition.pageKey).title };
}
