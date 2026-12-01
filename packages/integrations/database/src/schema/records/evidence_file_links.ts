import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const evidenceFileLinks = recordsSchema.table("evidence_file_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  representation_purpose: text("representation_purpose").notNull(),
  linked_at: timestamp("linked_at", { withTimezone: true, precision: 6, mode: "string" }),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  file_object_id: uuid("file_object_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7c4efc75f3b35ac292_ck", columns: [t.id] }),
  uniqueIndex("p_27893d31011bd921af_ix").on(t.public_id),
  uniqueIndex("p_418e64a897725c4093_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bd7a4001efbc2e417a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_aeb8778989de252623_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6f3eb383f361bdaa40_ix").on(t.record_reference_id),
  index("p_84cc0b1be3f73abdf4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a8127f56cf077677dc_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4f2a84801973e359fc_ix").on(t.data_space_id, t.file_object_id, t.id),
  index("p_c5de496cf1bc57da28_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_ba11644edd19256be2_ix").on(t.data_space_id, t.evidence_version_id, t.file_object_id, t.representation_purpose),
  check("p_8e6ffd93833c70df02_ck", sql.raw("reference_kind_key = 'records.evidence_file_links'")),
  check("p_847a07a4980459a09b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c7725b1aa7420195c0_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ee87b9ec6c702813f5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6198110705b9edbbd7_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d28446b6c47b748b11_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_72daea06eb2f387c2f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_900147c7c50af5489b_ck", sql.raw("\"representation_purpose\" IS NULL OR btrim(\"representation_purpose\") <> ''")),
  check("p_d1d5e051be682108ee_ck", sql.raw("\"linked_at\" IS NULL OR isfinite(\"linked_at\")")),
  check("p_4b318f0ff624c10752_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b51417b35c761ae2f3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6bfa9bc6f49cb5cd41_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a194d92a3ae8288cc9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_947c415c9d10b7a173_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_feb47116d5d0725992_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_09c123844f99fe8dbe_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_51befd201734a39a9d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_9bb023d8d2041bfdd7_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_86dc0b9f091de06888_fk","columns":["data_space_id","file_object_id"],"target":"records.file_objects","targetColumns":["data_space_id","id"]},{"name":"p_a7af06948307c4c4ce_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_dd1f90d239fa4d8067_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.evidence_file_links", evidenceFileLinks);
