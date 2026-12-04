import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
export const templatePreviewFields = [
  {
    key: "patient_name",
    label: "Patient Name",
    mode: "text",
    example: "Mira Sethi",
  },
  {
    key: "clinic_name",
    label: "Clinic Name",
    mode: "text",
    example: "North Clinic Jaipur",
  },
  {
    key: "appointment_date",
    label: "Appointment Date As Stated",
    mode: "text",
    example: "03 Dec 2026",
  },
  {
    key: "appointment_time",
    label: "Appointment Time And Zone",
    mode: "text",
    example: "10:00 Asia/Kolkata",
  },
] as const;
export type TemplateToken = (typeof templatePreviewFields)[number]["key"];
const tokenPattern = /{{\s*([a-z][a-z0-9_]*)\s*}}/g;
export function templateTokens(body: string) {
  const tokens = [...body.matchAll(tokenPattern)].map((match) => match[1]!);
  if (
    tokens.some(
      (token) => !templatePreviewFields.some((field) => field.key === token),
    ) ||
    /[{}]/.test(body.replace(tokenPattern, ""))
  )
    throw new Error(
      "Use Only The Listed Template Placeholders With Balanced Double Braces",
    );
  return [...new Set(tokens)] as TemplateToken[];
}
export function renderTemplatePreview(
  body: string,
  values: Record<TemplateToken, string>,
) {
  templateTokens(body);
  return body.replace(tokenPattern, (_match, token: TemplateToken) => {
    if (!Object.hasOwn(values, token) || typeof values[token] !== "string")
      throw new Error("Provide The Listed Preview Value");
    return values[token];
  });
}
const text = z
  .string()
  .trim()
  .min(1, "Describe The Configuration Purpose")
  .max(5000);
const key = z
  .string()
  .trim()
  .regex(
    /^[a-z][a-z0-9_]{0,63}$/,
    "Use A Stable Lowercase Code With Letters, Numbers And Underscores",
  );
const common = {
  ...sourceEvidenceSchema.shape,
  code: key,
  name: text,
  purpose: text,
  targetContext: text,
  changeReason: optionalSourceText,
};
export const presentationConfigSchema = z
  .discriminatedUnion("kind", [
    z
      .object({
        ...common,
        kind: z.literal("message_template"),
        channel: z.enum(["desk", "email", "sms"]),
        body: z.string().trim().min(1, "Enter The Message Text").max(10000),
      })
      .strict(),
    z
      .object({
        ...common,
        kind: z.literal("option_set"),
        options: z
          .array(
            z
              .object({
                code: key,
                label: z
                  .string()
                  .trim()
                  .min(1, "Enter The Option Label")
                  .max(120),
                tone: z.enum(["neutral", "success", "warning", "danger"]),
              })
              .strict(),
          )
          .min(1, "Add At Least One Option")
          .max(50),
      })
      .strict(),
  ])
  .superRefine((value, context) => {
    if (value.kind === "message_template")
      try {
        templateTokens(value.body);
      } catch (error) {
        context.addIssue({
          code: "custom",
          path: ["body"],
          message: (error as Error).message,
        });
      }
    if (
      value.kind === "option_set" &&
      new Set(value.options.map((option) => option.code)).size !==
        value.options.length
    )
      context.addIssue({
        code: "custom",
        path: ["options"],
        message: "Each Option Code Must Be Unique Within This Version",
      });
  });
export const presentationConfigFields = [
  { key: "name", label: "Configuration Name", mode: "text" },
  { key: "code", label: "Stable Configuration Code", mode: "text" },
  { key: "purpose", label: "Purpose And Meaning", mode: "area" },
  {
    key: "targetContext",
    label: "Intended Audience And Consuming Context",
    mode: "area",
  },
  { key: "changeReason", label: "Version Change Reason", mode: "area" },
] as const;
export type PresentationConfigInput = z.input<typeof presentationConfigSchema>;
export type PresentationConfigVersion = z.output<
  typeof presentationConfigSchema
> &
  RecordedSourceEvidence & {
    version: number;
    approvalAccount?: RecordedSourceEvidence;
  };
export type PresentationConfigView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: PresentationConfigVersion[];
};
