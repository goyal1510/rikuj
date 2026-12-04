import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
const text = z.string().trim().min(1, "Enter A Value").max(500);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(2000).optional(),
);
const common = {
  name: text,
  phone: optional,
  email: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.email("Enter A Valid Email").optional(),
  ),
  address: optional,
  notes: optional,
  status: z.enum(["active", "inactive"]),
};
export const directoryInputSchema = z.discriminatedUnion("kind", [
  z
    .object({
      ...common,
      kind: z.literal("facilities"),
      facilityType: z.enum(["clinic", "hospital"]),
      operatingPartyName: text,
      timezone: z.literal("Asia/Kolkata"),
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("professionals"),
      designation: text,
      serviceScope: optional,
      engagementText: optional,
      registrationReference: optional,
      registrationSource: optional,
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("services"),
      serviceType: text,
      serviceCode: optional,
      durationText: optional,
      effectiveFrom: z.preprocess(
        (v) => (v === "" ? undefined : v),
        z.string().refine(isCivilDate, "Enter A Valid Date").optional(),
      ),
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("tests"),
      testCode: optional,
      specimenText: optional,
      performingParty: text,
      reportingParty: text,
      collectionContext: optional,
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("products"),
      productType: text,
      unitLabel: text,
      manufacturer: optional,
      catalogueReference: optional,
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("funding-parties"),
      partyType: text,
      sourceName: optional,
      schemeContext: optional,
      sourceReference: optional,
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("partners"),
      businessType: text,
      operatorName: text,
      serviceScope: optional,
      sourceReference: optional,
    })
    .strict(),
  z
    .object({
      ...common,
      kind: z.literal("classifications"),
      codeSystem: text,
      code: text,
      release: text,
      licenceNote: optional,
    })
    .strict(),
]);
export type DirectoryInput = z.infer<typeof directoryInputSchema>;
export type DirectoryKind = DirectoryInput["kind"];
export type DirectoryEntry = DirectoryInput & {
  publicId: string;
  organizationId: string;
  facilityIds: string[];
  createdAt?: string;
  createdBy?: string;
  revision: number;
  updatedAt: string;
  history: {
    revision: number;
    at: string;
    actorId: string;
    before: DirectoryInput;
  }[];
};
export function directoryInput(entry: DirectoryEntry): DirectoryInput {
  const schema = directoryInputSchema.options.find(
    (option) => option.shape.kind.value === entry.kind,
  )!;
  return schema.parse(
    Object.fromEntries(
      Object.keys(schema.shape).map((key) => [
        key,
        (entry as unknown as Record<string, unknown>)[key],
      ]),
    ),
  );
}
