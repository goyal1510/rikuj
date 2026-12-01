import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const payInputVersions = workforceSchema.table("pay_input_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  period_from: date("period_from", { mode: "string" }).notNull(),
  period_until: date("period_until", { mode: "string" }).notNull(),
  input_kind: text("input_kind").notNull(),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  calculation_basis: text("calculation_basis"),
  engagement_id: uuid("engagement_id").notNull(),
  effect_version_id: uuid("effect_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  input_kind_version_id: uuid("input_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_055625be7f3641477f_ck", columns: [t.id] }),
  uniqueIndex("p_955dc05d194447636d_ix").on(t.public_id),
  uniqueIndex("p_e3f298651cd826f1f8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a5b6979d895dad811e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_586eac79acc413f31b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_825c5beb7e3cc4f1f0_ix").on(t.record_reference_id),
  index("p_33fa189654fea86915_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5e6c6617c99a612b6d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4e6dfcd7ffabdbc93e_ix").on(t.data_space_id, t.engagement_id, t.id),
  index("p_daaf43b0eb7c13bd38_ix").on(t.data_space_id, t.effect_version_id, t.id).where(sql.raw("effect_version_id IS NOT NULL")),
  index("p_6f0c3594a4fbc1715e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_03cdbb5b5b6244007d_ck", sql.raw("reference_kind_key = 'workforce.pay_input_versions'")),
  check("p_873914a99e45dbe243_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_df6859aa3f6d750218_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a30c77e091486016ef_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6be33c427270d71df9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_582ac071d0da694aa3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_af5b2a43e82007402c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ed7b0863078b89e8a3_ck", sql.raw("\"period_from\" IS NULL OR isfinite(\"period_from\")")),
  check("p_f9eca5c4e9475c5877_ck", sql.raw("\"period_until\" IS NULL OR isfinite(\"period_until\")")),
  check("p_f3dfa5693f6de484f5_ck", sql.raw("\"input_kind\" IS NULL OR btrim(\"input_kind\") <> ''")),
  check("p_c03b0090c17baa40f0_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_01db68926e73c5f52e_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_666985bab0083aceeb_ck", sql.raw("\"calculation_basis\" IS NULL OR btrim(\"calculation_basis\") <> ''")),
  check("p_b48911f18d56798473_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a22a568063b0782f56_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_76b1d145a24bc4db3f_ck", sql.raw("\"period_until\" IS NULL OR \"period_from\" IS NULL OR \"period_until\" > \"period_from\"")),
  ...foreignKeys(t, [{"name":"p_93f09e37477787836f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ceee4ec65515aa3dc1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_43a57539051c14094f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7aef99278434579f1e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_19006374374b378dcf_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b192e1b0088611b0dc_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_300f7c57814d63073d_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_b77e0ff9edd264ff39_fk","columns":["data_space_id","effect_version_id"],"target":"finance.effect_versions","targetColumns":["data_space_id","id"]},{"name":"p_5569b4921424e2bded_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_404d4afee63e8996da_fk","columns":["input_kind_version_id","input_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_26c1337253c2d501f1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.pay_input_versions", payInputVersions);
