import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const incidents = supportSchema.table("incidents", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  reported_at: timestamp("reported_at", { withTimezone: true, precision: 6, mode: "string" }),
  incident_kind: text("incident_kind").notNull(),
  description_text: text("description_text").notNull(),
  sensitivity_context: text("sensitivity_context").notNull(),
  context_reference_id: uuid("context_reference_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  incident_kind_version_id: uuid("incident_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_601ae3456110f0b5ac_ck", columns: [t.id] }),
  uniqueIndex("p_c93ae1f3d799737309_ix").on(t.public_id),
  uniqueIndex("p_4164901d7346be91e6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_184ef694950bec4e2b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4f521c4ae6299496cd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_dde44617861b31197e_ix").on(t.record_reference_id),
  index("p_7c3c5ccca14d7698ef_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_db6d13b71d966ef158_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0487bea82765800222_ix").on(t.data_space_id, t.context_reference_id, t.id).where(sql.raw("context_reference_id IS NOT NULL")),
  index("p_2566c83de83a366984_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_df80ffd46364dd3c32_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ae5fcc19daa028454a_ck", sql.raw("reference_kind_key = 'support.incidents'")),
  check("p_9c71c64e451dd3071f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_76f13b7cd3071481ea_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d265a2fb7bd72faf8e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e92cd55ec31a3cda3f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ca4d5ceba24f19fa63_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ab5b935b8c9d6f0c3e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0f91128f0b5f496485_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_ec98d7cea6806db6b8_ck", sql.raw("\"reported_at\" IS NULL OR isfinite(\"reported_at\")")),
  check("p_cb6c1e07af448006d8_ck", sql.raw("\"incident_kind\" IS NULL OR btrim(\"incident_kind\") <> ''")),
  check("p_0f4c84e6441f8d23fe_ck", sql.raw("\"description_text\" IS NULL OR btrim(\"description_text\") <> ''")),
  check("p_4affd8d06364abdf0a_ck", sql.raw("\"sensitivity_context\" IS NULL OR btrim(\"sensitivity_context\") <> ''")),
  check("p_9c227b312e2b03d9d3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_94550fd76c583dc3b5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f965fd92bb9c25edca_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c72099a57c00f3a9ad_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9fda92cd8f198dcc3c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fc088ea98e18f1e793_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2988c3df5ab505f42c_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b95bcd56b1c76b0630_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6fcf863b4ac333bf7a_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_105cc37951e6b5a55d_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e780feeb2ff0d301c1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_bf12f5fb32912ef941_fk","columns":["incident_kind_version_id","incident_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_6473c8d8a068094df2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.incidents", incidents);
