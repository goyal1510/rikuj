import { uuid, text, timestamp, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const paymentPlanVersions = financeSchema.table("payment_plan_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  total_amount: numeric("total_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code").notNull(),
  terms_context: text("terms_context").notNull(),
  responsibility_id: uuid("responsibility_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6441e5fcdef020a5af_ck", columns: [t.id] }),
  uniqueIndex("p_910be68ddb526f1e47_ix").on(t.public_id),
  uniqueIndex("p_7942eea9a28aa70f0d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c7d92a52e835bf20f5_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d08be4d0137dc9330b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_53fb1f3b1cdd5faf24_ix").on(t.record_reference_id),
  index("p_136a80cae2c900d4ff_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2d8f933ad6d8cca4fd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f3d4de488afaca1705_ix").on(t.data_space_id, t.responsibility_id, t.id),
  index("p_d704e9d6ab4a3799af_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_03a854bcfab7254109_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_934f99ae647bd87363_ck", sql.raw("reference_kind_key = 'finance.payment_plan_versions'")),
  check("p_fe25948c67b87af18e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1284d25309b14f29c6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_901f80e79a0a2f0442_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_151a48feeac682338e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7cde94ade5f302c317_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c4e702d814d6992fa6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2ed13f9a193b0fcfb4_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_124ed6700e15bf4f80_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_0a25694d04e10f3197_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_8ca2ef29c5da75fed2_ck", sql.raw("\"total_amount\" IS NULL OR \"total_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_0885cd99fa8546ba6a_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_83b88e9186de7bf14a_ck", sql.raw("\"terms_context\" IS NULL OR btrim(\"terms_context\") <> ''")),
  check("p_15e1dc0f91a0955a88_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_37ef0ec34c8870d0c3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_58c8aae79f5a7dcc3e_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_1fe505bca7e30e2819_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0a73b8e94a3c410a49_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_aa5b1fcbdc602c2886_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_db1f9752bd53880e37_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c5bac5453364bbdaac_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_602680189d9c8ecd1c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c47bce75b2781f034f_fk","columns":["data_space_id","responsibility_id"],"target":"finance.responsibility_portions","targetColumns":["data_space_id","id"]},{"name":"p_80eae52a8f8f90be31_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5bb71ee3c56941f44c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_990ffc287073bd9444_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.payment_plan_versions", paymentPlanVersions);
