import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const materialAcceptanceEvents = diagnosticsSchema.table("material_acceptance_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  decision_kind: text("decision_kind").notNull(),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  reason_text: text("reason_text"),
  affected_material_context: text("affected_material_context"),
  test_item_id: uuid("test_item_id").notNull(),
  specimen_id: uuid("specimen_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_kind_version_id: uuid("decision_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_fee4d03d979912a8e3_ck", columns: [t.id] }),
  uniqueIndex("p_29bad36b87f789f9e4_ix").on(t.public_id),
  uniqueIndex("p_3814e5a6aec7636281_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b3fe5fc20799e6d8b4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_481353af6f0c6981f1_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_67c19220fe45ab775f_ix").on(t.record_reference_id),
  index("p_1f016905dc6d88cbd5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0c4d57cbaa9c6f45e3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b08315d738928cd2e2_ix").on(t.data_space_id, t.test_item_id, t.id),
  index("p_c87f9101a8845404f0_ix").on(t.data_space_id, t.specimen_id, t.id).where(sql.raw("specimen_id IS NOT NULL")),
  index("p_4bbf772c3be6d6e74e_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_947e0a34077109f7db_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_93a26dc828fcd876c6_ck", sql.raw("reference_kind_key = 'diagnostics.material_acceptance_events'")),
  check("p_1c130a16bc10c2fb99_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_84e10c7093baaed30f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_54cc97e11f02e11169_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a7f716b053528225b4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_df2c459f604ae32eca_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_19188dfa483fade3b6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2f9674ba18cb304dfa_ck", sql.raw("\"decision_kind\" IS NULL OR btrim(\"decision_kind\") <> ''")),
  check("p_1269b9ab480a2aea85_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_c1c4e9edb1bbc38b9c_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_588e4f0c14578b3e29_ck", sql.raw("\"affected_material_context\" IS NULL OR btrim(\"affected_material_context\") <> ''")),
  check("p_61547af9d44a7eed12_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bd5300d673efdc936f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4b11d0b037345a25db_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1700539ca19771ce37_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2b3711212dcc2f2023_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3f713ddda2585e65d8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f8d7533cf88c71d910_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2e158d0583e13e35d5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_47deb8ce583552ac8d_fk","columns":["data_space_id","test_item_id"],"target":"diagnostics.lab_test_items","targetColumns":["data_space_id","id"]},{"name":"p_c053dd175c8de25032_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_508ecb847d7ea89787_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3f3dabee05e20c1a6b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_372a9b8fb39e40b92a_fk","columns":["decision_kind_version_id","decision_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e3f521c82aefb300fb_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.material_acceptance_events", materialAcceptanceEvents);
