import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communicationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const templateVersions = communicationSchema.table("template_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  purpose_code: text("purpose_code").notNull(),
  channel_kind: text("channel_kind").notNull(),
  language_tag: text("language_tag").notNull(),
  subject_template: text("subject_template"),
  body_template: text("body_template").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  purpose_code_version_id: uuid("purpose_code_version_id").notNull(),
  channel_kind_version_id: uuid("channel_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_8a1e2b0ac4e1460266_ck", columns: [t.id] }),
  uniqueIndex("p_5e4c9507e9472dcae4_ix").on(t.public_id),
  uniqueIndex("p_02923868e7cc8dadd3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d5f250f3a52044c743_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4d6d873eb731b268ea_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2ac4524dbd268ede50_ix").on(t.record_reference_id),
  index("p_d7d4805a1648e3b7d5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7b7d8e5a36d6fa1874_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_99b7183b3c6766e75f_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_54c14d64c86989614a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b4efedc520f82c6ee3_ck", sql.raw("reference_kind_key = 'communication.template_versions'")),
  check("p_ae7b62087495556b6d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_08127a8415c8d1dc25_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9c6becec831f53c5bc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_29be2b00753af73e4b_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_071bb8fa22a6b49b0b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f21fb0fc15222f52b6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5afbeefe21ad562c50_ck", sql.raw("\"purpose_code\" IS NULL OR btrim(\"purpose_code\") <> ''")),
  check("p_d92656f044f8004a83_ck", sql.raw("\"channel_kind\" IS NULL OR btrim(\"channel_kind\") <> ''")),
  check("p_11e5dc85362b6f6b40_ck", sql.raw("\"language_tag\" IS NULL OR btrim(\"language_tag\") <> ''")),
  check("p_b0edebacb7e6f14ee0_ck", sql.raw("\"subject_template\" IS NULL OR btrim(\"subject_template\") <> ''")),
  check("p_81534939055c6eb96c_ck", sql.raw("\"body_template\" IS NULL OR btrim(\"body_template\") <> ''")),
  check("p_208a627c6d122b121c_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_27ed69291ecbc80cee_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_62fdc074c940a32890_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b9b039bf16dee8f747_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_3f0e5b14095b124d5b_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_01c2045be31b515aa5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d62cb8003756ab91d5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a237c8fb5fedb5705d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e708e3a924064d2996_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1c177d592d62051bce_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_07ebe953ea626882c0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_21f5f530b17efbc41d_fk","columns":["data_space_id","previous_version_id"],"target":"communication.template_versions","targetColumns":["data_space_id","id"]},{"name":"p_2dde7e7ffbf70cda29_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_363a6a0b58b1796e55_fk","columns":["purpose_code_version_id","purpose_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_42f42b77f2dc7fb412_fk","columns":["channel_kind_version_id","channel_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_111b62f024a0921352_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("communication.template_versions", templateVersions);
