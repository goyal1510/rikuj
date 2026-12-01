import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const anaesthesiaRecords = hospitalSchema.table("anaesthesia_records", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  record_kind: text("record_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_method_context: text("source_method_context"),
  procedure_event_id: uuid("procedure_event_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_kind_version_id: uuid("record_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1a7e7e8ce8fda884d8_ck", columns: [t.id] }),
  uniqueIndex("p_5de003bbda525df710_ix").on(t.public_id),
  uniqueIndex("p_179ea24928ce6d3b05_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6ada00d986268ac73a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4b0d84ae5527bd2d89_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8a1c898080e5357989_ix").on(t.record_reference_id),
  index("p_b4fb211c785a299147_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_da0f54ad98d7e2ecce_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f58f2d67f1f29aa714_ix").on(t.data_space_id, t.procedure_event_id, t.id),
  index("p_131463f76c3383e857_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_87b3e490d459858b71_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4c84b52f77de5ea989_ck", sql.raw("reference_kind_key = 'hospital.anaesthesia_records'")),
  check("p_ed98155105408751ee_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e7bf04b6164164b5fb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_77830abf3aaf34c6f6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ee68fa1823f23e980f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_56740db16cf166fb2d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f8e340917d6db03985_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_175eb56c276d4e11a5_ck", sql.raw("\"record_kind\" IS NULL OR btrim(\"record_kind\") <> ''")),
  check("p_e57356f6da20759788_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_8f1c215d4930fd96e2_ck", sql.raw("\"source_method_context\" IS NULL OR btrim(\"source_method_context\") <> ''")),
  check("p_436221291b551bd342_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c5ba4152b3a36b3b12_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9fb46be9320534f8e8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d367ddbcca29bc1c5b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7a192fa6b7bb5d89de_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b819de3bd3885a74ef_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9deb958934357f7e2e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b895123e05701054b4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5f321fe4b1b1c90b9b_fk","columns":["data_space_id","procedure_event_id"],"target":"hospital.procedure_events","targetColumns":["data_space_id","id"]},{"name":"p_3e7aea59cacf32f8a3_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8fca25bb02ff3095ed_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_21e65a091b0b6ce9fc_fk","columns":["record_kind_version_id","record_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e310d2874e22798279_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.anaesthesia_records", anaesthesiaRecords);
