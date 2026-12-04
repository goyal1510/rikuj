import { z } from "zod";
export const personalTableDefaultsSchema = z
  .object({
    pageSize: z.union([z.literal(10), z.literal(25), z.literal(50)]),
    density: z.enum(["comfortable", "compact"]),
  })
  .strict();
export type PersonalTableDefaults = z.infer<typeof personalTableDefaultsSchema>;
export type PersonalPreferences = PersonalTableDefaults & { revision: number };
export const defaultPersonalPreferences: PersonalPreferences = {
  revision: 0,
  pageSize: 10,
  density: "comfortable",
};
export const personalDensityOptions = [
  { value: "comfortable", label: "Comfortable Rows" },
  { value: "compact", label: "Compact Rows" },
] as const;
