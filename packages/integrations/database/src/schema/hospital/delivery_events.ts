import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const deliveryEvents = hospitalSchema.table("delivery_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_timing_context: text("source_timing_context"),
  recorded_outcome_context: text("recorded_outcome_context"),
  pregnancy_id: uuid("pregnancy_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_df1dff0f6701b66d68_ck", columns: [t.id] }),
  uniqueIndex("p_fdec815ab4b2d329de_ix").on(t.public_id),
  uniqueIndex("p_3b386683b232a02861_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_102f98bff80b386985_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1ef10ae38034ca1cf5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0f9c40f4e0ded3cedc_ix").on(t.record_reference_id),
  index("p_da2f92e1a3cebc62df_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_05bb1ae6907bd5847e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_61e7dfe110372b719a_ix").on(t.data_space_id, t.pregnancy_id, t.id),
  index("p_98d3779d49a336ac98_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_2d460a25b396b78f13_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_3db370ee3e60b9379e_ck", sql.raw("reference_kind_key = 'hospital.delivery_events'")),
  check("p_5318d61b38f8b0a27f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6e3bdf05fd4f8fff06_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_409422ce85b96b503f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cb4fb77a1abcb58a35_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1796c55c58fde896e4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ca34f6b87f85aee3ad_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e921dc9bf508e35cda_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_751cdf863ea03456f2_ck", sql.raw("\"source_timing_context\" IS NULL OR btrim(\"source_timing_context\") <> ''")),
  check("p_c3f06c14f8781af923_ck", sql.raw("\"recorded_outcome_context\" IS NULL OR btrim(\"recorded_outcome_context\") <> ''")),
  check("p_5ec5c3efc10c7a34bb_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_03df8be846568e89a0_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_145ba44883ed6c13ed_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ec0f48285547e69c90_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1b943f441976d9a686_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e88f45bf3f17e3a0c9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3d5eac2f673e8ffd1e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3688ace5b6f5a86d91_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_766dace2454344cbbf_fk","columns":["data_space_id","pregnancy_id"],"target":"clinical.pregnancy_contexts","targetColumns":["data_space_id","id"]},{"name":"p_683909a133a92a3b7f_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dcd8e99edc95a7d453_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_6703e77b848f20c944_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.delivery_events", deliveryEvents);
