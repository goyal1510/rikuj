import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const deviceUnits = supplySchema.table("device_units", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  product_definition_id: uuid("product_definition_id"),
  unit_description: text("unit_description").notNull(),
  serial_number: text("serial_number"),
  batch_reference: text("batch_reference"),
  external_unit_reference: text("external_unit_reference"),
  external_unit_issuer: text("external_unit_issuer"),
  identity_uncertainty_note: text("identity_uncertainty_note"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_4bae3f6fcabdfc80e6_ck", columns: [t.id] }),
  uniqueIndex("p_d9ebb2418116523dec_ix").on(t.public_id),
  uniqueIndex("p_20c8c28bb0c24ca533_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bc0cc779c7a2c913b2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_907c48841bda30f5d0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7d1b770ff22ff62c2c_ix").on(t.record_reference_id),
  index("p_ae38d85742ae2fd57f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b6340a921c86becd2f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d77c7b6313ab731749_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_d26f520b8ef1b36321_ix").on(t.data_space_id, t.product_definition_id, t.id).where(sql.raw("product_definition_id IS NOT NULL")),
  index("p_1a6a4fe4b12a72783a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0ff27454511f1b9c8d_ck", sql.raw("reference_kind_key = 'supply.device_units'")),
  check("p_60203088c2db3b4367_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_998e85545e2408ddb9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3836b02cc02494d221_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_fbb5c2371d0c495ca8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f698c003b3db4ff754_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_df364ca723235b439a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8b6fb7ffb7cb3b7b55_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_8a1d8bd38e0ef07aa5_ck", sql.raw("\"unit_description\" IS NULL OR btrim(\"unit_description\") <> ''")),
  check("p_ca4b0ded26a84cf326_ck", sql.raw("\"serial_number\" IS NULL OR btrim(\"serial_number\") <> ''")),
  check("p_a5a5c67c2d4a1d1804_ck", sql.raw("\"batch_reference\" IS NULL OR btrim(\"batch_reference\") <> ''")),
  check("p_5005bee14396231ee8_ck", sql.raw("\"external_unit_reference\" IS NULL OR btrim(\"external_unit_reference\") <> ''")),
  check("p_17cef24479a3f811fd_ck", sql.raw("\"external_unit_issuer\" IS NULL OR btrim(\"external_unit_issuer\") <> ''")),
  check("p_46ed443a66896452a2_ck", sql.raw("\"identity_uncertainty_note\" IS NULL OR btrim(\"identity_uncertainty_note\") <> ''")),
  check("p_13ed3244e55093d901_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_046099068c28f8032b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a1e409552f0704da5a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c24a2e6f95aa4eed1d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f85f3c5c2a4e4a5025_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_876571bc9adc120ae9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_641fc56f4f135bb588_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_51324c7f11048df486_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a50f689b00412533d0_fk","columns":["data_space_id","product_definition_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_2c3042fd8b07a5f8df_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d6b0ea91331342c70b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.device_units", deviceUnits);
