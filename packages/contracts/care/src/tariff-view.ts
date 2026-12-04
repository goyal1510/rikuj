import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { isDecimalAmount } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().max(2000).optional(),
);
export const tariffInputSchema = z
  .object({
    name: z.string().trim().min(1, "Enter A Tariff Name").max(300),
    effectiveFrom: z.string().refine(isCivilDate, "Enter A Valid Start Date"),
    effectiveUntil: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.string().refine(isCivilDate, "Enter A Valid End Date").optional(),
    ),
    openEnded: z.boolean(),
    currency: z.literal("INR"),
    sourceReference: optional,
    items: z
      .array(
        z
          .object({
            targetKind: z.enum(["service", "product"]),
            targetId: z.string().min(1, "Select A Service Or Product"),
            unitPrice: z.preprocess(
              (value) => (value === "" ? undefined : value),
              z
                .string()
                .refine(
                  (value) => isDecimalAmount(value) && !value.startsWith("-"),
                  "Enter A Nonnegative Decimal Price (Up To 6 Decimal Places)",
                )
                .optional(),
            ),
            priceUnit: optional,
            sourceItemCode: optional,
            inclusions: optional,
          })
          .strict(),
      )
      .min(1, "Add At Least One Rate Item"),
  })
  .strict()
  .superRefine((input, context) => {
    if (!input.openEnded && !input.effectiveUntil)
      context.addIssue({
        code: "custom",
        path: ["effectiveUntil"],
        message: "Enter An End Date Or Choose No End Date",
      });
    if (input.openEnded && input.effectiveUntil)
      context.addIssue({
        code: "custom",
        path: ["effectiveUntil"],
        message: "An Open Period Cannot Also Have An End Date",
      });
    if (input.effectiveUntil && input.effectiveUntil <= input.effectiveFrom)
      context.addIssue({
        code: "custom",
        path: ["effectiveUntil"],
        message: "End Date Must Follow Start Date",
      });
    input.items.forEach((item, index) => {
      if (item.unitPrice !== undefined && !item.priceUnit)
        context.addIssue({
          code: "custom",
          path: ["items", index, "priceUnit"],
          message: "Add The Price Unit",
        });
    });
  });
export type TariffInput = z.infer<typeof tariffInputSchema>;
export type TariffVersionView = TariffInput & {
  publicId: string;
  version: number;
  state: "draft" | "supplied";
  recordedAt: string;
  recordedBy: string;
  previousVersionId?: string;
};
export type TariffView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: TariffVersionView[];
};
